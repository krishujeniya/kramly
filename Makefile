.PHONY: deploy check

check:
	@test -f frontend/index.html
	@test -f docs/SKILL.md
	@echo "OK"

deploy:
	wrangler pages deploy frontend --project-name=kramly --branch=main --force
