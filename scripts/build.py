import json
import re
import shutil
import tomllib

from pathlib import Path

from jinja2 import (
    Environment,
    FileSystemLoader,
    StrictUndefined,
)

from markdown_it import MarkdownIt


def load(path):
    return json.loads(
        Path(path).read_text(encoding="utf-8")
    )


src = Path("_input/source")
out = Path("_site")

site = load("data/corporation.json")
repo = load("_input/repo.json")
latest = load("_input/latest.json")

tag = latest["tag_name"]

if not re.fullmatch(r"v?\d+\.\d+\.\d+", tag):
    raise ValueError(
        f"Invalid release tag: {tag}"
    )


env = Environment(
    loader=FileSystemLoader("."),
    autoescape=True,
    undefined=StrictUndefined,
)


markdown = MarkdownIt(
    "commonmark",
    {
        "html": False,
    },
).enable("table")


cargo = tomllib.loads(
    (src / "Cargo.toml").read_text(
        encoding="utf-8"
    )
)


env.globals.update(
    site=site,

    projects=load(
        "data/projects.json"
    ),

    repo=repo,

    latest=latest,

    releases=load(
        "_input/releases.json"
    ),

    tag=tag,

    version=tag.removeprefix("v"),

    sha=Path("_input/sha")
        .read_text(encoding="utf-8")
        .strip(),

    dev=cargo["package"]["version"],

    config=(src / "config.sios")
        .read_text(encoding="utf-8"),

    md=markdown.render,
)


if out.exists():
    shutil.rmtree(out)


boot = out / "sios-bootloader"


for folder, destination in [
    ("assets", out),
    ("bootloader/assets", boot),
]:
    shutil.copytree(
        folder,
        destination / "assets",
    )


for name in [
    "boot-menu",
    "boot-test",
    "tui-boot-menu",
]:
    image = src / f"assets/{name}.png"

    if image.is_file():
        shutil.copy(
            image,
            boot / "assets",
        )


env.globals["tui"] = (
    boot / "assets/tui-boot-menu.png"
).exists()


for file in [
    *Path(".").glob("google*.html"),
    Path("_input/state"),
]:
    shutil.copy(file, out)


for folder in [
    Path("."),
    Path("bootloader"),
    Path("bootloader/docs"),
]:
    for file in folder.glob("*.html"):
        if file.name.startswith("google"):
            continue

        path = file.as_posix().replace(
            "bootloader/",
            "sios-bootloader/",
            1,
        )

        destination = out / path

        destination.parent.mkdir(
            parents=True,
            exist_ok=True,
        )

        document_name = (
            "introduction"
            if file.stem == "index"
            else file.stem
        )

        document = (
            src
            / "docs"
            / f"{document_name}.md"
        )

        extra = ""

        if (
            folder.name == "docs"
            and document.is_file()
        ):
            extra = document.read_text(
                encoding="utf-8"
            )

        url = "/" + path.removesuffix(
            "index.html"
        )

        template = env.get_template(
            str(file)
        )

        content = template.render(
            url=url,
            extra=extra,
        )

        destination.write_text(
            content,
            encoding="utf-8",
        )


for name in [
    "robots.txt",
    "sitemap.xml",
    "search.json",
]:
    template = env.get_template(
        "templates/" + name
    )

    (out / name).write_text(
        template.render(),
        encoding="utf-8",
    )


json.loads(
    (out / "search.json").read_text(
        encoding="utf-8"
    )
)


for page in out.rglob("*.html"):
    content = page.read_text(
        encoding="utf-8"
    )

    links = re.findall(
        r'(?:href|src)="(/[^"]*)"',
        content,
    )

    for link in links:
        relative = (
            link.split("#")[0]
            .lstrip("/")
        )

        target = out / relative

        if not target.exists():
            raise ValueError(
                f"Broken link in {page}: {link}"
            )