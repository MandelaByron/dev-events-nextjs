
const User = async ({params}: {params: Promise<{id : string}>}) => {
  const {id}  = await params;
  return (
    <div>
      <h1>Showing Details of User #{id}</h1>
    </div>
  )
}

export default User
