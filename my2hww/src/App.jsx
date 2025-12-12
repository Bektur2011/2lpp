import { useQuery } from '@tanstack/react-query'

function App() {
  const fetchData = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos')
    return res.json()
  }

  const { data } = useQuery({
    queryKey: ['items'],
    queryFn: fetchData
  })

  return (
    <div>
      {data && data.map(item => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}
    </div>
  )
}

export default App