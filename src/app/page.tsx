import {prisma} from "@/utils/db";
import {revalidatePath} from "next/cache";

export default async function Home() {
    const data = await prisma.todo.findMany({
        select: {
            input: true,
            id: true,
        }
    })

    async function getData(formData: FormData) {
        'use server'
        let inp = formData.get("input") as string
        console.log(inp)
        await prisma.todo.create({
            data: {input: inp}
        })
        revalidatePath("/");
    }

    async function editData(formData: FormData) {
        'use server'
        let id = formData.get('inputId') as string
        let inp = formData.get('input') as string
        await prisma.todo.update({
            where: {id: id},
            data: {input: inp}
        })
        revalidatePath("/");
    }
    async function deleteData(formData: FormData) {
        'use server'
        let id = formData.get("inputId") as string
        await prisma.todo.delete({
            where: {id: id}
        })
        revalidatePath("/");

    }
  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="rounded-xl p-8">
        <form action={getData} className="flex flex-col gap-4">
          <input className="px-4 py-2 border-2 border-pink-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300" type="text" name="input" placeholder="Add a todo..." />
          <button className="bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition duration-300" type="submit">Add todo</button>
        </form>
          <div>
              {data.map((todo) => {
               return(
                   <form action={editData} className="flex items-center justify-between space-x-4" key={todo.id}>
                       <input type="hidden" name="inputId" value={todo.id}/>
                       <input className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg" type="text" name="input" defaultValue={todo.input}/>
                       <div className="flex space-x-2">
                        <button className="bg-pink-500 text-white py-1.5 px-4 rounded-lg hover:bg-pink-600 transition duration-300" type="submit">Save</button>
                        <button className="bg-red-500 text-white py-1.5 px-4 rounded-lg hover:bg-red-600 transition duration-300" formAction={deleteData}>Delete</button>
                       </div>
                  </form>
               )
              })}
          </div>
      </div>
    </div>
  );
}
