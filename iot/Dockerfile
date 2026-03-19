FROM python:3.9-slim

WORKDIR /app

ENV PYTHONUNBUFFERED=1

RUN pip install requests

COPY . .

# Wait a bit longer to let backend and blockchain start, then start sensor
CMD ["sh", "-c", "sleep 20 && python sensor_sim.py"]
