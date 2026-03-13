from django.urls import path
from .views import list_properties, predict_price

urlpatterns = [
    path('properties/', list_properties, name='list_properties'),
    path('predict/', predict_price, name='predict_price'),
]
