import { useNotifications } from "../context/NotificationContext";

export default function DeeplyNestedButton() {
    const { addNotification } = useNotifications();

    return (
        <button
        onClick={() => addNotification("Item added to cart!", "success")}
        style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
        >
        Add to Cart
        </button>
    );
}
