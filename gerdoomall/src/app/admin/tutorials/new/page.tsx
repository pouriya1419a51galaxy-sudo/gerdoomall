import ContentForm from '@/components/admin/ContentForm'

export default function NewTutorialPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-brown-dark mb-6">افزودن آموزش جدید</h1>
      <ContentForm kind="tutorials" />
    </div>
  )
}
