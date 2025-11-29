import requests
import numpy as np
import joblib
from tensorflow.keras.models import load_model
from rest_framework.decorators import api_view
from rest_framework.response import Response

AQI_API_TOKEN = "1eae6db966163662b08ceba5dce9a5aa916e0462"

@api_view(["GET"])
def get_city_aqi(request):
    city = request.GET.get("city")
    if not city:
        return Response({"error": "City name required"}, status=400)

    url = f"https://api.waqi.info/feed/{city}/?token={AQI_API_TOKEN}"
    r = requests.get(url).json()

    if r["status"] != "ok":
        return Response({"error": "Invalid city"}, status=400)

    return Response({
        "city": city,
        "current_aqi": r["data"]["aqi"],
        "dominant_pollutant": r["data"].get("dominentpol")
    })

@api_view(["GET"])
def get_forecast(request):
    city = request.GET.get("city")
    if not city:
        return Response({"error": "City name required"}, status=400)

    url = f"https://api.waqi.info/feed/{city}/?token={AQI_API_TOKEN}"
    r = requests.get(url).json()

    if r["status"] != "ok":
        return Response({"error": "Invalid city"}, status=400)

    curr = r["data"]["aqi"]

    # Dummy forecast: next 24 hours slightly changing
    forecast = [{"hour": str(i+1), "aqi": curr + np.random.randint(-5, 6)} for i in range(24)]

    return Response({"city": city, "current_aqi": curr, "forecast": forecast})
