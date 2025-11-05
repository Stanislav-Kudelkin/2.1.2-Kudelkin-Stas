import './App.css'
import { useState } from 'react'
import { Input, Button, Conclusion } from './components'

function App() {
  const [newFieldValue, setNewFieldValue] = useState('')
  const [newFieldName, setNewFieldName] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})

  const handleAddObject = () => {
    if (newFieldName.trim()) {
      setFields((prev) => ({ ...prev, [newFieldName]: newFieldValue }))
      setNewFieldName('')
      setNewFieldValue('')
    }
    return
  }
  return (
    <>
      <Input
        label="Название поля: "
        value={newFieldName}
        onChange={(event) => {
          setNewFieldName(event.currentTarget.value)
        }}
      ></Input>
      <Input
        label="Значение поля: "
        value={newFieldValue}
        onChange={(event) => {
          setNewFieldValue(event.currentTarget.value)
        }}
      ></Input>
      <Button title="Создать поле в обьекте" onClick={handleAddObject}></Button>
      <Conclusion title="Обьект: " data={fields}></Conclusion>
    </>
  )
}

export default App
