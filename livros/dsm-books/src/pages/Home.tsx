import { Typography } from "@mui/material";
import BookList from "../componets/BookList";

export default function Home() {
    return (
        <>
        <Typography variant="h4" gutterBottom>Referências Bibliograficas</Typography>
        <BookList/>
        </>
    );
}