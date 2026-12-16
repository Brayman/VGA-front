import { Link, useParams } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function EditRatePage() {
    const { id } = useParams()
    return (
        <div className="p-6 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Редактировать игру</h1>
            <h2 className="mb-4 text-muted-foreground">ID игры: {id}</h2>
            <Button variant="outline" asChild>
                <Link to="/">Назад</Link>
            </Button>
        </div>
    )
}