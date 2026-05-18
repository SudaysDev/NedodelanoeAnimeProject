'use client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTodos, addTodo, updateTodo, deleteTodo, Todo } from '@/services/todoService';
import { useForm } from 'react-hook-form';
import { Trash2, Info, Check, Plus, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useState } from 'react';
export default function TodoshkaPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: todos, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  })
  const { register, handleSubmit, reset } = useForm<Partial<Todo>>()
  const addMutation = useMutation({
    mutationFn: addTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      toast.success('User added successfully!')
      reset();
      setIsModalOpen(false)
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Todo> }) => updateTodo(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
      toast.success('User deleted!')
    },
  });

  const onSubmit = (data: Partial<Todo>) => {
    addMutation.mutate({
      name: data.name,
      price: data.price,
      stock: data.stock || false,
      status: data.status || false,
      img: data.img || 'https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/62.jpg',
    });
  };

  const handleToggleStatus = (todo: Todo) => {
    updateMutation.mutate({ id: todo.id, data: { status: !todo.status } });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[100vh] bg-[#020617]">
        <div className="animate-spin rounded-full h-[64px] w-[64px] border-t-[4px] border-b-[4px] border-[#8b5cf6]"></div>
      </div>
    );
  }

  const filteredTodos = todos?.filter((todo) => 
    todo.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-[100vh] bg-[#020617] p-[32px] text-[#ffffff] font-sans relative">
      <div className="w-[1200px] mx-auto flex flex-col gap-[40px]">
        
        <div className="flex items-center justify-between gap-[32px] bg-[#0f172a]/50 p-[32px] rounded-[24px] backdrop-blur-[24px] border-[1px] border-[#1e293b] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
          <div>
            <h1 className="text-[48px] font-extrabold bg-gradient-to-r from-[#c084fc] to-[#6366f1] bg-clip-text text-transparent tracking-[-1px]">
              Todoshka
            </h1>
            <p className="text-[#94a3b8] mt-[8px] text-[18px]">Manage your users with style and ease.</p>
          </div>
          
          <div className="flex items-center gap-[16px] w-[400px]">
            <div className="bg-[#020617] p-[8px] rounded-[16px] border-[1px] border-[#1e293b]/80 shadow-inner flex items-center w-full">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search users..."
                className="bg-transparent text-[14px] px-[16px] py-[8px] focus:outline-none w-full placeholder:text-[#475569] font-medium"
              />
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#7c3aed] hover:bg-[#8b5cf6] text-[#ffffff] w-[56px] h-[56px] rounded-[16px] transition-all shadow-[0_10px_15px_-3px_rgba(139,92,246,0.25)] flex items-center justify-center shrink-0"
            >
              <Plus size={24} strokeWidth={3} />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-[24px]">
          {filteredTodos?.slice().reverse().map((todo) => (
            <div
              key={todo.id}
              className={`group relative overflow-hidden rounded-[24px] p-[24px] transition-all duration-[500ms] border-[1px] backdrop-blur-[4px] shadow-[0_20px_25px_-5px_rgba(0,0,0,0.3)] flex flex-col justify-between h-[220px] w-[282px]
                ${todo.status 
                  ? 'bg-[#064e3b]/20 border-[#064e3b]/30 shadow-[#064e3b]/5' 
                  : 'bg-[#0f172a]/40 border-[#1e293b] hover:border-[#8b5cf6]/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.1)] hover:-translate-y-[4px]'
                }`}
            >
              <div className="flex items-start justify-between gap-[16px]">
                <div className="flex items-center gap-[16px]">
                  <div className="relative">
                    <img src={todo.img} alt={todo.name} className={`w-[56px] h-[56px] rounded-[16px] object-cover transition-all duration-[300ms] ${todo.status ? 'grayscale opacity-[0.5]' : 'shadow-lg border-[2px] border-[#334155]/50'}`} />
                    {todo.status && (
                      <div className="absolute right-[-8px] bottom-[-8px] bg-[#10b981] rounded-full p-[4px] border-[2px] border-[#022c22]">
                        <Check size={12} className="text-[#ffffff]" />
                      </div>
                    )}
                  </div>
                  
                  <div className="max-w-[140px]">
                    <h3 className={`font-bold text-[18px] leading-[1.2] truncate transition-colors duration-[300ms] ${todo.status ? 'text-[#10b981]/70 line-through' : 'text-[#f1f5f9] group-hover:text-[#ede9fe]'}`}>
                      {todo.name}
                    </h3>
                    <p className={`font-mono mt-[4px] text-[16px] ${todo.status ? 'text-[#047857]/50' : 'text-[#a78bfa]'}`}>${todo.price}</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-[16px] flex justify-between items-center">
                <div className="flex gap-[8px]">
                  <span className={`text-[12px] px-[10px] py-[4px] rounded-[8px] font-medium transition-colors ${todo.stock ? 'bg-[#6366f1]/10 text-[#818cf8] border-[1px] border-[#6366f1]/20' : 'bg-[#f43f5e]/10 text-[#fb7185] border-[1px] border-[#f43f5e]/20'}`}>
                    {todo.stock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
                
                <div className="flex items-center gap-[8px] bg-[#020617]/50 rounded-[12px] p-[4px] border-[1px] border-[#1e293b]/50 opacity-[0] group-hover:opacity-[1] transition-all duration-[300ms] translate-y-[8px] group-hover:translate-y-[0px]">
                  <button
                    onClick={() => handleToggleStatus(todo)}
                    className={`p-[8px] rounded-[8px] transition-colors ${todo.status ? 'text-[#34d399] hover:bg-[#34d399]/10' : 'text-[#94a3b8] hover:text-[#34d399] hover:bg-[#34d399]/10'}`}
                    title="Toggle Status"
                  >
                    <Check size={18} />
                  </button>
                  <div className="w-[1px] h-[16px] bg-[#1e293b]"></div>
                  <button
                    onClick={() => router.push(`/todoshka/${todo.id}`)}
                    className="p-[8px] text-[#94a3b8] hover:text-[#60a5fa] hover:bg-[#60a5fa]/10 rounded-[8px] transition-colors"
                    title="Info & Edit"
                  >
                    <Info size={18} />
                  </button>
                  <div className="w-[1px] h-[16px] bg-[#1e293b]"></div>
                  <button
                    onClick={() => deleteMutation.mutate(todo.id)}
                    className="p-[8px] text-[#94a3b8] hover:text-[#fb7185] hover:bg-[#fb7185]/10 rounded-[8px] transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[50] flex items-center justify-center p-[16px] bg-[#000000]/60 backdrop-blur-[4px]">
          <div className="bg-[#0f172a] border-[1px] border-[#1e293b] rounded-[24px] p-[32px] w-[450px] shadow-2xl relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-[24px] right-[24px] text-[#94a3b8] hover:text-[#ffffff] transition-colors"
            >
              <X size={24} />
            </button>
            <h2 className="text-[24px] font-bold mb-[24px] text-[#f1f5f9]">Add New User</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[20px]">
              <div>
                <label className="text-[14px] text-[#94a3b8] font-medium mb-[4px] block">Name</label>
                <input
                  {...register('name', {required: true })}
                  className="w-full bg-[#020617] border-[1px] border-[#1e293b] rounded-[12px] px-[16px] py-[12px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0]"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="text-[14px] text-[#94a3b8] font-medium mb-[4px] block">Price ($)</label>
                <input
                  {...register('price')}
                  type="number"
                  step="0.01"
                  className="w-full bg-[#020617] border-[1px] border-[#1e293b] rounded-[12px] px-[16px] py-[12px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0]"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="text-[14px] text-[#94a3b8] font-medium mb-[4px] block">Image URL</label>
                <input
                  {...register('img')}
                  className="w-full bg-[#020617] border-[1px] border-[#1e293b] rounded-[12px] px-[16px] py-[12px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0]"
                  placeholder="https://..."
                />
              </div>

              <div className="flex gap-[24px] pt-[8px]">
                <label className="flex items-center gap-[12px] cursor-pointer group">
                  <input
                    type="checkbox"
                    {...register('stock')}
                    className="w-[20px] h-[20px] rounded-[4px] border-[1px] border-[#334155] bg-[#020617] text-[#6366f1] focus:ring-[#6366f1] focus:ring-offset-[#020617] transition-all"
                  />
                  <span className="text-[#cbd5e1] group-hover:text-[#ffffff] transition-colors">In Stock</span>
                </label>

                <label className="flex items-center gap-[12px] cursor-pointer group">
                  <input
                    type="checkbox"
                    {...register('status')}
                    className="w-[20px] h-[20px] rounded-[4px] border-[1px] border-[#334155] bg-[#020617] text-[#10b981] focus:ring-[#10b981] focus:ring-offset-[#020617] transition-all"
                  />
                  <span className="text-[#cbd5e1] group-hover:text-[#ffffff] transition-colors">Completed</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={addMutation.isPending}
                className="w-full bg-[#7c3aed] hover:bg-[#8b5cf6] text-[#ffffff] py-[12px] rounded-[12px] font-bold transition-all shadow-[0_10px_15px_-3px_rgba(139,92,246,0.25)] mt-[16px] disabled:opacity-[0.5]"
              >
                Save User
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
