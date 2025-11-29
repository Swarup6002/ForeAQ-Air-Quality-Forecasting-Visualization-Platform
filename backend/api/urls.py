from django.urls import path
from .views import get_city_aqi, get_forecast

urlpatterns = [
    path("aqi/", get_city_aqi),
    path("forecast/", get_forecast),
]
