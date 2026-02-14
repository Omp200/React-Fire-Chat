import { useAuth, useUser } from "reactfire"

const Dashboard = () => {

    const auth = useAuth()
    const {data: user} = useUser()

  return (
    <div>
        <h1>DasBoard Page</h1>
        <p>Welcome, {user?.displayName || "Guest"}</p>
        <p>Email: {user?.email || "Not provided"}</p>

        <button onClick={() => auth.signOut()}>Sing Out</button>
    </div>
  )
}

export default Dashboard