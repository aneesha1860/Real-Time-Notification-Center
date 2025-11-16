import { useNotifications } from "../context/NotificationContext";

export default function NotificationPortal() {
    const { notifications, removeNotification } = useNotifications();

    return (
        <div className="notification-container">
            {notifications.map((n) => (
                <div
                    key={n.id}
                    className={`toast toast-${n.type}`}
                    onClick={() => removeNotification(n.id)}
                >
                    {n.message}
                </div>
            ))}
        </div>
    );
}
