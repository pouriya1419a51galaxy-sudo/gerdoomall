import ContentForm from '@/components/admin/ContentForm'

export default function NewArticlePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">افزودن مقاله جدید</h1>
      <ContentForm kind="articles" />
    </div>
  )
}
