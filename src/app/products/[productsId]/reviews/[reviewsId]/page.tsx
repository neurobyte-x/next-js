export default async function reviews({params,}:{params:Promise < {productsId: string, reviewsId: string}>;}) 
{
 const {productsId, reviewsId} =  await params;
 return (
    <h1>Review {reviewsId} for Product {productsId} </h1>
 );
}