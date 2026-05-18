'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTodo, updateTodo, Todo } from '@/services/todoService';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Save, Loader2, Package, Tag, CheckCircle2 } from 'lucide-react';
import { useEffect, use } from 'react';
import toast from 'react-hot-toast';

export default function TodoInfoPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: todo, isLoading } = useQuery({
    queryKey: ['todo', resolvedParams.id],
    queryFn: () => getTodo(resolvedParams.id),
  });

  const { register, handleSubmit, reset } = useForm<Partial<Todo>>();

  useEffect(() => {
    if (todo) {
      reset(todo);
    }
  }, [todo, reset]);

  const updateMutation = useMutation({
    mutationFn: (data: Partial<Todo>) => updateTodo(resolvedParams.id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todo', resolvedParams.id] });
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      toast.success('Successfully updated!');
      router.push('/todoshka');
    },
    onError: () => {
      toast.error('Failed to update.');
    }
  });

  const onSubmit = (data: Partial<Todo>) => {
    updateMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[100vh] bg-[#020617]">
        <Loader2 className="animate-spin text-[#8b5cf6]" size={48} />
      </div>
    );
  }

  if (!todo) return null;

  return (
    <div className="min-h-[100vh] bg-[#020617] p-[32px] text-[#ffffff] flex flex-col items-center justify-center font-sans relative overflow-hidden">
      <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] w-[600px] h-[600px] bg-[#7c3aed]/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="w-[800px] relative z-[10] flex flex-col gap-[32px]">
        
        <button 
          onClick={() => router.back()}
          className="group flex items-center gap-[8px] text-[#94a3b8] hover:text-[#ffffff] transition-colors bg-[#0f172a]/50 hover:bg-[#1e293b] border-[1px] border-[#1e293b] px-[16px] py-[8px] rounded-[12px] w-[140px] backdrop-blur-[12px]"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-[4px] transition-transform" />
          <span className="font-medium text-[14px]">Back to List</span>
        </button>

        <div className="bg-[#0f172a]/60 border-[1px] border-[#334155]/50 rounded-[32px] p-[40px] backdrop-blur-[24px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-[32px] mb-[40px] pb-[40px] border-b-[1px] border-[#1e293b]/80">
            <div className="relative">
              <img src={todo.img} alt={todo.name} className="w-[128px] h-[128px] rounded-[24px] object-cover shadow-[0_20px_25px_-5px_rgba(0,0,0,0.5)] border-[1px] border-[#334155]" />
              {todo.status && (
                <div className="absolute bottom-[-12px] right-[-12px] bg-[#10b981] text-[#ffffff] p-[8px] rounded-[12px] shadow-lg border-[2px] border-[#0f172a]">
                  <CheckCircle2 size={24} />
                </div>
              )}
            </div>
            <div>
              <h1 className="text-[36px] font-bold text-[#f1f5f9] tracking-[-1px]">{todo.name}</h1>
              <div className="flex items-center gap-[12px] mt-[12px]">
                <span className="bg-[#020617] text-[#94a3b8] px-[12px] py-[4px] rounded-[8px] text-[14px] font-mono border-[1px] border-[#1e293b]">
                  ID: {todo.id}
                </span>
                <span className={`px-[12px] py-[4px] rounded-[8px] text-[14px] font-medium ${todo.stock ? 'bg-[#6366f1]/10 text-[#818cf8]' : 'bg-[#f43f5e]/10 text-[#fb7185]'}`}>
                  {todo.stock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-[32px]">
            <div className="flex flex-col gap-[12px]">
              <label className="text-[14px] text-[#94a3b8] font-semibold flex items-center gap-[8px]">
                <Tag size={16} /> Name
              </label>
              <input
                {...register('name', { required: true })}
                className="w-full bg-[#020617]/50 border-[1px] border-[#334155]/50 rounded-[16px] px-[20px] py-[16px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0] shadow-inner text-[16px]"
              />
            </div>

            <div className="flex gap-[32px]">
              <div className="flex flex-col gap-[12px] w-full">
                <label className="text-[14px] text-[#94a3b8] font-semibold">Price ($)</label>
                <input
                  {...register('price')}
                  type="text"
                  className="w-full bg-[#020617]/50 border-[1px] border-[#334155]/50 rounded-[16px] px-[20px] py-[16px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0] shadow-inner font-mono text-[18px]"
                />
              </div>

              <div className="flex flex-col gap-[12px] w-full">
                <label className="text-[14px] text-[#94a3b8] font-semibold">Image URL</label>
                <input
                  {...register('img')}
                  className="w-full bg-[#020617]/50 border-[1px] border-[#334155]/50 rounded-[16px] px-[20px] py-[16px] focus:outline-none focus:ring-[2px] focus:ring-[#8b5cf6] transition-all text-[#e2e8f0] shadow-inner text-[14px]"
                />
              </div>
            </div>

            <div className="flex items-center gap-[24px] py-[24px] border-t-[1px] border-[#1e293b]/80">
              <label className="flex items-center gap-[16px] cursor-pointer group bg-[#020617]/50 px-[24px] py-[16px] rounded-[16px] border-[1px] border-[#1e293b] w-full hover:border-[#6366f1]/50 transition-colors">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    {...register('stock')}
                    className="peer w-[24px] h-[24px] rounded-[6px] border-[1px] border-[#475569] bg-[#1e293b] text-[#6366f1] focus:ring-[#6366f1] focus:ring-offset-[#0f172a] transition-all cursor-pointer appearance-none checked:bg-[#6366f1] checked:border-[#6366f1]"
                  />
                  <CheckCircle2 size={16} className="absolute text-[#ffffff] opacity-[0] peer-checked:opacity-[100] pointer-events-none" />
                </div>
                <div>
                  <div className="text-[#e2e8f0] font-medium group-hover:text-[#ffffff] transition-colors text-[16px]">In Stock</div>
                  <div className="text-[12px] text-[#64748b] mt-[2px]">Available for purchase</div>
                </div>
              </label>

              <label className="flex items-center gap-[16px] cursor-pointer group bg-[#020617]/50 px-[24px] py-[16px] rounded-[16px] border-[1px] border-[#1e293b] w-full hover:border-[#10b981]/50 transition-colors">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    {...register('status')}
                    className="peer w-[24px] h-[24px] rounded-[6px] border-[1px] border-[#475569] bg-[#1e293b] text-[#10b981] focus:ring-[#10b981] focus:ring-offset-[#0f172a] transition-all cursor-pointer appearance-none checked:bg-[#10b981] checked:border-[#10b981]"
                  />
                  <CheckCircle2 size={16} className="absolute text-[#ffffff] opacity-[0] peer-checked:opacity-[100] pointer-events-none" />
                </div>
                <div>
                  <div className="text-[#e2e8f0] font-medium group-hover:text-[#ffffff] transition-colors text-[16px]">Completed</div>
                  <div className="text-[12px] text-[#64748b] mt-[2px]">Task status completed</div>
                </div>
              </label>
            </div>

            <button
              type="submit"
              disabled={updateMutation.isPending}
              className="w-full flex items-center justify-center gap-[12px] bg-gradient-to-r from-[#7c3aed] to-[#4f46e5] hover:from-[#8b5cf6] hover:to-[#6366f1] text-[#ffffff] py-[20px] rounded-[16px] font-bold text-[18px] transition-all shadow-[0_10px_15px_-3px_rgba(139,92,246,0.25)] disabled:opacity-[0.5]"
            >
              {updateMutation.isPending ? <Loader2 className="animate-spin" size={24} /> : <Save size={24} />}
              <span>Save Changes</span>
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
