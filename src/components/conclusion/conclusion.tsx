import './styles.css'

interface ConclusionPropr {
  data: Record<string, string>
  title: string
}

export const Conclusion = ({ data, title }: ConclusionPropr) => {
  const jsonString = JSON.stringify(data)
  return (
    <p>
      {title} {jsonString}
    </p>
  )
}
