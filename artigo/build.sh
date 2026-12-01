#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")"
template_dir="$PWD/build/ieeeaccess-template"
template_url='https://ieeeaccess.ieee.org/wp-content/uploads/2026/05/ACCESS_latex_template_20260513-1-1.zip'
template_sha256='60c7efc9db8ac9e8bdb31c550ad4e03cb6f258a878ececc0bc690b6203e45a67'

if [[ ! -f "$template_dir/.sha256" ]] || [[ "$(< "$template_dir/.sha256")" != "$template_sha256" ]]; then
    mkdir -p build
    staging_dir=$(mktemp -d build/ieeeaccess-download.XXXXXX)
    trap 'rm -rf -- "$staging_dir"' EXIT

    curl --fail --silent --show-error --location --retry 2 \
        --output "$staging_dir/template.zip" "$template_url"
    printf '%s  %s\n' "$template_sha256" "$staging_dir/template.zip" | sha256sum --check --status
    mkdir -p "$template_dir"
    unzip -joq "$staging_dir/template.zip" \
        '*/ieeeaccess.cls' '*/IEEEtran.cls' '*/IEEEtran.bst' '*/spotcolor.sty' \
        '*/logo.png' '*/notaglinelogo.png' '*/bullet.png' \
        '*/*.fd' '*/*.map' '*/*.tfm' '*/*.pfb' -d "$template_dir"
    printf '%s\n' "$template_sha256" > "$template_dir/.sha256"
fi

export TEXINPUTS="$template_dir:${TEXINPUTS:-}"
export BSTINPUTS="$template_dir:${BSTINPUTS:-}"
export TEXFONTMAPS="$template_dir:${TEXFONTMAPS:-}"
export TFMFONTS="$template_dir:${TFMFONTS:-}"
export T1FONTS="$template_dir:${T1FONTS:-}"

latexmk -pdf -outdir=build -interaction=nonstopmode -halt-on-error \
    -pdflatex='pdflatex -no-shell-escape %O %S' figuras/selecao.tex figuras/etapas.tex main.tex
