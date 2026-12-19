from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Equipment
from .serializers import EquipmentSerializer


class EquipmentViewSet(viewsets.ModelViewSet):
    queryset = Equipment.objects.all()
    serializer_class = EquipmentSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        equipment = serializer.save()
        self.broadcast_update("created", equipment)

    def perform_update(self, serializer):
        equipment = serializer.save()
        self.broadcast_update("updated", equipment)

    def perform_destroy(self, instance):
        equipment_data = EquipmentSerializer(instance).data
        instance.delete()
        self.broadcast_update("deleted", equipment_data)

    def broadcast_update(self, action, equipment):
        channel_layer = get_channel_layer()

        async_to_sync(channel_layer.group_send)(
            "equipment_updates",
            {
                "type": "equipment.update",
                "data": {
                    "event": action,
                    "equipment": EquipmentSerializer(equipment).data,
                },
            },
        )