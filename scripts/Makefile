SHELL := /bin/sh

up:
	docker-compose -f scripts/docker-compose.yml up --build

down:
	docker-compose -f scripts/docker-compose.yml down -v

train:
	docker-compose -f scripts/docker-compose.yml run --rm backend bash -lc "python -u /app/ml/train.py"
