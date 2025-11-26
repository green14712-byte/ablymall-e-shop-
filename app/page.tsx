import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div>
      <Button>button</Button>
      <button className="text-red-300 bg-amber-100">button</button>
      <Button variant={'destructive'} size={'lg'}>
        Button (lg)
      </Button>
      <Button variant={'outline'} size={'sm'}>
        Button (sm)
      </Button>
      <Button variant={'secondary'} size={'sm'}>
        secondary Button (sm)
      </Button>
      <Button variant={'ghost'} size={'sm'}>
        ghost Button (sm)
      </Button>
    </div>
  )
}
