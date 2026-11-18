import React, { useState } from 'react';
import { MessageSquare, Send, Plus } from 'lucide-react';
import { useLearner } from '../context/LearnerContext';
import type { CommunityPost } from '../types/curriculum';
import { CefrBadge } from '../components/CefrBadge';

const CATEGORIES: Array<'All' | CommunityPost['category']> = [
  'All',
  'Grammar Q&A',
  'Vocabulary & Roots',
  'Study Tips',
];

export const CommunityPage: React.FC = () => {
  const { uiLang, profile, communityPosts, addCommunityPost, addCommunityReply } =
    useLearner();

  const [category, setCategory] = useState<'All' | CommunityPost['category']>(
    'All'
  );
  const [composerOpen, setComposerOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArabic, setNewArabic] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newCategory, setNewCategory] =
    useState<CommunityPost['category']>('Grammar Q&A');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const filteredPosts =
    category === 'All'
      ? communityPosts
      : communityPosts.filter((p) => p.category === category);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    addCommunityPost({
      category: newCategory,
      title: newTitle.trim(),
      arabicSnippet: newArabic.trim() || undefined,
      author: profile.name,
      authorLevel: profile.generalLevel,
      body: newBody.trim(),
    });
    setNewTitle('');
    setNewArabic('');
    setNewBody('');
    setComposerOpen(false);
  };

  const handleReplySubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    const draft = replyDrafts[postId] ?? '';
    if (!draft.trim()) return;
    addCommunityReply(postId, draft);
    setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold text-slate-900">
            {uiLang === 'ar' ? 'مجتمع المتعلمين' : 'Community'}
          </h1>
          <p className="text-sm text-slate-500">
            Forum tanya jawab Nahwu, Sharaf, kosakata serapan, dan tips belajar sesama pembelajar Indonesia.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setComposerOpen((prev) => !prev)}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Buat Diskusi</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-700 border-gray-200 hover:border-indigo-300'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {composerOpen && (
        <form
          onSubmit={handleCreatePost}
          className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-3"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900">
              Pertanyaan atau Catatan Baru
            </h2>
            <select
              aria-label="Kategori diskusi"
              value={newCategory}
              onChange={(e) =>
                setNewCategory(e.target.value as CommunityPost['category'])
              }
              className="px-3 py-1.5 text-xs font-semibold bg-gray-50 border border-gray-200 rounded-lg text-slate-800"
            >
              <option value="Grammar Q&A">Grammar Q&amp;A</option>
              <option value="Vocabulary & Roots">Vocabulary &amp; Roots</option>
              <option value="Study Tips">Study Tips</option>
            </select>
          </div>
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Judul pertanyaan..."
            className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500"
          />
          <input
            type="text"
            dir="rtl"
            value={newArabic}
            onChange={(e) => setNewArabic(e.target.value)}
            placeholder="مثال عربي (opsional)..."
            className="w-full px-3.5 py-2 text-sm font-arabic-reading bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500"
          />
          <textarea
            rows={3}
            required
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            placeholder="Tulis pertanyaan atau pengalaman belajar Anda..."
            className="w-full px-3.5 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setComposerOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-gray-100 rounded-lg cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg cursor-pointer"
            >
              Kirim Diskusi
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs space-y-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-indigo-600">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-slate-700">
                    {post.author}
                  </span>
                  <CefrBadge level={post.authorLevel} />
                </div>
                <span>{post.createdAt}</span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                {post.title}
              </h2>

              {post.arabicSnippet && (
                <div
                  dir="rtl"
                  className="px-3.5 py-2 rounded-lg bg-indigo-50/70 text-indigo-950 font-arabic-reading text-base font-semibold"
                >
                  {post.arabicSnippet}
                </div>
              )}

              <p className="text-sm text-slate-600 leading-relaxed">
                {post.body}
              </p>
            </div>

            {post.replies.length > 0 && (
              <div className="pt-3 border-t border-gray-100 space-y-2.5">
                {post.replies.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-3 rounded-xl bg-gray-50 border border-gray-100 space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-bold text-slate-800">
                        {rep.author}
                      </span>
                      <CefrBadge level={rep.authorLevel} />
                      <span className="text-slate-400">{rep.createdAt}</span>
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {rep.body}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => handleReplySubmit(e, post.id)}
              className="flex items-center gap-2 pt-2 border-t border-gray-100"
            >
              <MessageSquare
                className="w-4 h-4 text-slate-400 shrink-0"
                aria-hidden="true"
              />
              <input
                type="text"
                value={replyDrafts[post.id] ?? ''}
                onChange={(e) =>
                  setReplyDrafts((prev) => ({
                    ...prev,
                    [post.id]: e.target.value,
                  }))
                }
                placeholder="Tulis balasan Anda..."
                className="flex-1 px-3 py-1.5 text-sm bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:bg-white focus:border-indigo-500"
              />
              <button
                type="submit"
                aria-label="Kirim balasan"
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Balas</span>
              </button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
};
