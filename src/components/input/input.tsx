import './styles.css'

interface InputProps {
  label: string
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const Input = ({ value, label, onChange }: InputProps) => {
  return (
    <>
      <label>{label}</label>
      <input value={value} onChange={onChange}></input>
    </>
  )
}
