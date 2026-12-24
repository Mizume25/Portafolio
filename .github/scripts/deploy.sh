#!/usr/bin/env bash
# Se ejecuta EN EL SERVIDOR, enviado por .github/workflows/deploy.yml. Uso: deploy.sh RUTA COMMIT
#
# La web se sirve desde RUTA/dist. Si algo falla antes del cambio de carpeta, sigue la versión anterior.
# Para volver atrás a mano: mv dist dist-mal && mv dist-old dist
set -euo pipefail

main() {
    cd "$1"
    local commit="$2"

    # --- Comprobaciones ---
    [ -f dist-new/index.html ] || { echo "No ha llegado el build"; exit 1; }
    [ "$(git branch --show-current)" = main ] || { echo "El servidor no está en la rama main"; exit 1; }
    [ -z "$(git status --porcelain --untracked-files=no)" ] || { echo "Hay archivos cambiados a mano:"; git status --short --untracked-files=no; exit 1; }

    # --- git pull, hasta el commit exacto que se ha compilado ---
    git fetch --quiet origin main
    git merge-base --is-ancestor HEAD "$commit" || { echo "El servidor tiene commits que no están en este despliegue"; exit 1; }
    git merge --ff-only --quiet "$commit"

    # --- Publicar el build ---
    rm -rf dist-old
    if [ -d dist ]; then mv dist dist-old; fi
    mv dist-new dist

    echo "Desplegado $commit"
}

# En una función: bash la lee entera antes de empezar, y ningún comando se come el resto del script
main "$@" < /dev/null
exit
