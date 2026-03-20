import { useMemo, useState } from 'react'
import './App.css'

// =========================
// 图标：用于 header 与卡片（不依赖外部资源）
// =========================
function IconSearch({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.4 16.4 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconBell({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 9.5a5.5 5.5 0 0 1 11 0v4.2c0 .8.3 1.6.9 2.2l.6.6H5l.6-.6c.6-.6.9-1.4.9-2.2V9.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 20a2.5 2.5 0 0 0 5 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconHeart({
  size = 16,
  filled,
}: {
  size?: number
  filled: boolean
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-7-4.7-9.3-9C1 8.5 2.9 6 5.8 6c1.7 0 3.1 1 4.2 2.2C11.1 7 12.5 6 14.2 6c2.9 0 4.8 2.5 3.1 6-2.3 4.3-5.3 6.7-5.3 6.7Z"
        stroke="currentColor"
        strokeWidth="2"
        fill={filled ? 'currentColor' : 'none'}
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconPin({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 12a2.2 2.2 0 1 0 0-4.4A2.2 2.2 0 0 0 12 12Z"
        fill="currentColor"
      />
    </svg>
  )
}

// =========================
// 组件 1：顶部状态栏（时间 + 指示图标占位）
// 对应设计稿：最上方系统状态条（示例用 9:41）
// =========================
function StatusBar() {
  return (
    <div className="status-bar">
      <span className="status-time">9:41</span>
      <div className="status-icons" aria-hidden="true">
        <span className="status-bar-icon" />
        <span className="status-bar-icon" />
        <span className="status-bar-icon" />
      </div>
    </div>
  )
}

// =========================
// 组件 2：Header 区域
// 对应设计稿：
// - 左：圆形头像占位
// - 中：Hello, Azbin👋 + 副标题
// - 右：搜索按钮（灰底）+ 通知按钮（橙底）
// =========================
function HeaderSection() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="avatar-placeholder" aria-hidden="true" />
      </div>

      <div className="header-center">
        <div className="header-line1">Hello, Azbin👋</div>
        <div className="header-line2">Find your perfect pet companion.</div>
      </div>

      <div className="header-right">
        <button className="icon-btn search-btn" aria-label="Search">
          <IconSearch />
        </button>
        <button className="icon-btn notify-btn" aria-label="Notifications">
          <IconBell />
        </button>
      </div>
    </header>
  )
}

// =========================
// 组件 3：Banner 卡片（Pet Lover Zone!）
// 对应设计稿：浅米色大圆角卡片 + 左文案 + Join Now 按钮 + 右侧灰色插图占位
// =========================
function PromoBanner() {
  return (
    <section className="promo-banner" aria-label="Promo">
      <div className="promo-left">
        <div className="promo-title">Pet Lover Zone!</div>
        <div className="promo-desc">Join our community and find your perfect furry friend</div>
        <button className="join-pill" type="button">
          Join Now
        </button>
      </div>
      <div className="promo-right" aria-hidden="true" />
    </section>
  )
}

// =========================
// 组件 4：Section 标题栏（如 Categories / Nearby Pets）
// 对应设计稿：标题左侧 + See All 右侧（橙色文本按钮）
// =========================
function SectionHeader({ title, rightText }: { title: string; rightText: string }) {
  return (
    <div className="section-header">
      <div className="section-title">{title}</div>
      <button className="section-seeall" type="button">
        {rightText}
      </button>
    </div>
  )
}

type Category = {
  id: 'dog' | 'cat' | 'bird' | 'rabbit'
  label: string
}

// =========================
// 组件 5：Categories 胶囊（带选中态）
// 对应设计稿：横向分类列表（选中：橙底白字；未选中：浅灰背景深色字）
// 交互：点击切换 active 状态（由 App 里的 activeCategory 控制）
// =========================
function CategoryChip({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  const iconLabel = label.slice(0, 1).toUpperCase()
  return (
    <button
      className={active ? 'category-chip active' : 'category-chip'}
      type="button"
      onClick={onClick}
    >
      <span className={active ? 'category-chip-icon active' : 'category-chip-icon'} aria-hidden="true">
        {iconLabel}
      </span>
      <span className={active ? 'category-chip-text active' : 'category-chip-text'}>{label}</span>
    </button>
  )
}

type Pet = {
  id: string
  category: Category['id']
  name: string
  distanceKm: number
  pricePerDay: number
}

// =========================
// 组件 6：PetCard（宠物横向卡片）
// 对应设计稿（每张卡片）：
// - 顶部：图片占位（灰色块）
// - 名称
// - 距离行：定位图标 + “x km away”
// - 底部：价格（橙色）+ 收藏按钮（浅粉底 + 心形；点击切换填充态）
// 交互：收藏按钮由 favorites 状态驱动
// =========================
function PetCard({
  pet,
  favorited,
  onToggleFavorite,
}: {
  pet: Pet
  favorited: boolean
  onToggleFavorite: (id: string) => void
}) {
  return (
    <article className="pet-card">
      <div className="pet-photo" aria-hidden="true" />

      <div className="pet-name">{pet.name}</div>

      <div className="pet-distance">
        <IconPin />
        <span>{pet.distanceKm.toFixed(1)} km away</span>
      </div>

      <div className="pet-bottom">
        <div className="pet-price">
          ${pet.pricePerDay}/day
        </div>
        <button
          type="button"
          className={favorited ? 'fav-btn favorited' : 'fav-btn'}
          aria-label="Favorite"
          onClick={() => onToggleFavorite(pet.id)}
        >
          <IconHeart filled={favorited} />
        </button>
      </div>
    </article>
  )
}

export default function App() {
  // categories：用于 Categories 胶囊（mock 数据）
  const categories: Category[] = [
    { id: 'dog', label: 'Dog' },
    { id: 'cat', label: 'Cat' },
    { id: 'bird', label: 'Bird' },
    { id: 'rabbit', label: 'Rabbit' },
  ]

  // pets：用于 Nearby Pets 横向卡片（mock 数据）
  const pets: Pet[] = [
    { id: 'buddy', category: 'dog', name: 'Buddy', distanceKm: 2.5, pricePerDay: 45 },
    { id: 'luna', category: 'cat', name: 'Luna', distanceKm: 1.8, pricePerDay: 50 },
    { id: 'charlie', category: 'bird', name: 'Charlie', distanceKm: 3.2, pricePerDay: 40 },
    { id: 'whiskers', category: 'rabbit', name: 'Whiskers', distanceKm: 0.8, pricePerDay: 49 },
    { id: 'chirpy', category: 'bird', name: 'Chirpy', distanceKm: 2.1, pricePerDay: 35 },
  ]

  // activeCategory：控制 Categories 的选中态，以及 Nearby Pets 展示哪些（这里为了简化默认不做“All”，可后续扩展）
  const [activeCategory, setActiveCategory] = useState<Category['id']>('dog')

  // favorites：收藏心形切换状态（mock，本地内存状态）
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    buddy: true,
  })

  // visiblePets：横向列表显示 3 张（mock + 简化）
  const visiblePets = useMemo(() => {
    // 简化：分类切换后展示对应分类的宠物；后续可扩展为“All”
    return pets.filter((p) => p.category === activeCategory).slice(0, 3)
  }, [activeCategory])

  // 收藏切换
  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    // 整体容器：做一个“手机框”的视觉层级
    <div className="app-root">
      <div className="phone-frame">
        <StatusBar />
        <div className="screen">
          {/* 顶部到内容区：严格按你提供的页面结构顺序渲染 */}
          <HeaderSection />
          <PromoBanner />

          <SectionHeader title="Categories" rightText="See All" />

          <div className="category-scroll" role="tablist" aria-label="Categories">
            {categories.map((c) => (
              <CategoryChip
                key={c.id}
                label={c.label}
                active={c.id === activeCategory}
                onClick={() => setActiveCategory(c.id)}
              />
            ))}
          </div>

          <SectionHeader title="Nearby Pets" rightText="See All" />

          <div className="pet-scroll" aria-label="Nearby pets">
            {visiblePets.map((pet) => (
              <PetCard
                key={pet.id}
                pet={pet}
                favorited={!!favorites[pet.id]}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
