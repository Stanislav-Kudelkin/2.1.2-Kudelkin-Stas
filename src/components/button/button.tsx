import './styles.css'

interface ButtonProps {
  onClick: React.MouseEventHandler<HTMLButtonElement>
  title: string
}

export const Button = ({ onClick, title }: ButtonProps) => {
  return <button onClick={onClick}>{title}</button>
}
