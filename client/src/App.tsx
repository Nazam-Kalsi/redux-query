import { useGetUserQuery, useLoginMutation, useLogoutMutation, useUpdateUserMutation } from "./store/useuser"

function App() {
  const {data, isLoading, error} = useGetUserQuery();
  const [login, { isLoading: loginLoading }] = useLoginMutation(); 
  const [logout] = useLogoutMutation();
  const [updateUser] = useUpdateUserMutation();
  return (
    <div className="app">
      <pre>
      {JSON.stringify(data, null, 2)}
      </pre>
      <button onClick={() => login()}>login</button>
      <button onClick={() => logout()}>logout</button>
      <button onClick={() => updateUser({first:"nzm"})}>Update</button>
    </div>
  )
}

export default App
