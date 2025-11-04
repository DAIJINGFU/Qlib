from typing import List

from fastapi import APIRouter, HTTPException

from ..schemas import NotificationItem
from ..services.datastore import store

router = APIRouter(prefix="/api/notifications", tags=["notifications"])


@router.get("", response_model=List[NotificationItem])
def list_notifications() -> List[NotificationItem]:
    return store.list_notifications()


@router.post("/{notification_id}/read", response_model=NotificationItem)
def mark_notification_read(notification_id: str) -> NotificationItem:
    notification = store.mark_notification_read(notification_id)
    if not notification:
        raise HTTPException(status_code=404, detail="通知不存在")
    return notification
