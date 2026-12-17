export default async function Product({
  params,
}) {
  const { id } = await params;
  return (
    <div className='w-screen min-h-screen flex justify-center items-center'>
      Product ID #{id} Page
    </div>
  );
}
