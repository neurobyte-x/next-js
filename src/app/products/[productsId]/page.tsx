export default async function PageDetails({params,}:{
    params:Promise < {productsId: string}>;
}) {
    const productsId =  (await params).productsId;
    return <h1>Details About Product {productsId}</h1>
}
