import { Link, useParams } from 'react-router-dom'
import lessons from '../data/lessons.json'

export function LessonDetail() {
  const { id } = useParams()
  const lesson = lessons.find((l) => l.id === id)
  if (!lesson) return <p className="p-5">未找到课程</p>

  return (
    <div className="flex flex-1 flex-col gap-4 p-5">
      <Link to="/lessons" className="text-[var(--primary)] no-underline">← 返回列表</Link>
      <section className="panel p-5">
        <h2 className="text-2xl font-bold">{lesson.title}</h2>
        <p className="mt-4 text-lg leading-relaxed">{lesson.body}</p>
      </section>
    </div>
  )
}
