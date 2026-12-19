from django.urls import path, include
from channels.routing import URLRouter

websocket_urlpatterns = [
    path("", include("equipment.routing")),
]