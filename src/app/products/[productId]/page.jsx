import { use } from 'react';
import ClientProductPage from './ClientProductPage'; // your client component

export default function SingleProductPage({ params }) {
    const { productId } = use(params); // ✅ unwrap the Promise
    return <ClientProductPage productId={parseInt(productId)} />;
}
