import json
from channels.generic.websocket import AsyncJsonWebsocketConsumer


class EquipmentConsumer(AsyncJsonWebsocketConsumer):

    async def connect(self):
        await self.channel_layer.group_add(
            "equipment_updates",
            self.channel_name
        )
        await self.accept()

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            "equipment_updates",
            self.channel_name
        )

    async def equipment_update(self, event):
        await self.send_json(event["data"])