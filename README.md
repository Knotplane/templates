# Knotplane templates

Knotplane's official catalog entries, starter sources, and the validation
shared with `Knotplane/core` live here. This repository contains no credentials
and does not contact source repositories or registries.

The initial catalog contains one Docker-image template because the current core
can plan and run image sources. Git copying, existing-Git references, and OCI
digest selection remain future runtime and source-management work. Core vendors
a reviewed revision of this repository under `src/bundled/templates` so an
operator does not need to build this repository independently.

Run `npm test` with Node 24 or newer.
