import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { getDb } from '@/firebase/db'
import { isFirebaseConfigured } from '@/firebase/config'

const defaultNews = [
  {
    id: 'seed-news-1',
    title: 'Christmas Eve Candlelight Service',
    excerpt:
      'Join us for a beautiful evening of carols, scripture readings, and candlelight as we celebrate the birth of our Savior.',
    category: 'Special Event',
    date: '2025-12-24',
    author: 'Church Council',
    image: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800',
    featured: true,
  },
  {
    id: 'seed-news-2',
    title: 'Youth Retreat 2025 Registration Open',
    excerpt:
      'A transformative weekend for our youth to grow in faith, build friendships, and discover their purpose.',
    category: 'Youth',
    date: '2025-11-15',
    author: 'Youth Ministry',
    image: 'https://images.unsplash.com/photo-1595429035839-c99c298ffdde?w=800',
    featured: true,
  },
  {
    id: 'seed-news-3',
    title: 'Community Outreach Program',
    excerpt:
      'Our monthly outreach serves over 200 families in the Menteng area with food, clothing, and hope.',
    category: 'Outreach',
    date: '2025-11-08',
    author: 'Outreach Team',
    image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800',
    featured: false,
  },
  {
    id: 'seed-news-4',
    title: 'New Members Welcome Class',
    excerpt: 'Learn about our church history, beliefs, and how to get involved in the community.',
    category: 'Announcement',
    date: '2025-11-01',
    author: 'Pastoral Team',
    image: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800',
    featured: false,
  },
  {
    id: 'seed-news-5',
    title: 'Choir Auditions Coming Soon',
    excerpt: 'Our renowned choir is looking for new voices to join the ministry of music.',
    category: 'Ministry',
    date: '2025-10-28',
    author: 'Music Director',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800',
    featured: false,
  },
]

const defaultEvents = [
  { id: 'seed-event-1', title: 'Sunday Worship Service', date: '2025-11-16', time: '09:00', location: 'Main Sanctuary', type: 'worship' },
  { id: 'seed-event-2', title: 'Bible Study - Book of Romans', date: '2025-11-19', time: '18:30', location: 'Fellowship Hall', type: 'study' },
  { id: 'seed-event-3', title: 'Youth Group Meeting', date: '2025-11-21', time: '16:00', location: 'Youth Center', type: 'youth' },
  { id: 'seed-event-4', title: 'Community Prayer Night', date: '2025-11-22', time: '19:00', location: 'Prayer Room', type: 'prayer' },
  { id: 'seed-event-5', title: 'Sunday Worship Service', date: '2025-11-23', time: '09:00', location: 'Main Sanctuary', type: 'worship' },
  { id: 'seed-event-6', title: 'Thanksgiving Special Service', date: '2025-11-27', time: '10:00', location: 'Main Sanctuary', type: 'worship' },
  { id: 'seed-event-7', title: 'Choir Rehearsal', date: '2025-11-28', time: '19:00', location: 'Music Room', type: 'ministry' },
]

const defaultVolunteers = [
  { id: 'seed-vol-1', name: 'Sarah Wijaya', role: 'Worship Team', email: 'sarah.w@email.com', phone: '+62 812-1111-2222', avatar: 'SW', status: 'active', joined: '2022' },
  { id: 'seed-vol-2', name: 'Michael Tanoto', role: 'Sound & Media', email: 'michael.t@email.com', phone: '+62 812-3333-4444', avatar: 'MT', status: 'active', joined: '2021' },
  { id: 'seed-vol-3', name: 'Grace Lumintang', role: 'Children Ministry', email: 'grace.l@email.com', phone: '+62 812-5555-6666', avatar: 'GL', status: 'active', joined: '2023' },
  { id: 'seed-vol-4', name: 'Daniel Kusuma', role: 'Usher & Welcome', email: 'daniel.k@email.com', phone: '+62 812-7777-8888', avatar: 'DK', status: 'active', joined: '2020' },
  { id: 'seed-vol-5', name: 'Ruth Anggraini', role: 'Hospitality', email: 'ruth.a@email.com', phone: '+62 812-9999-0000', avatar: 'RA', status: 'active', joined: '2022' },
  { id: 'seed-vol-6', name: 'Jonathan Surya', role: 'Youth Leader', email: 'jonathan.s@email.com', phone: '+62 813-1111-2222', avatar: 'JS', status: 'active', joined: '2019' },
  { id: 'seed-vol-7', name: 'Esther Halim', role: 'Prayer Team', email: 'esther.h@email.com', phone: '+62 813-3333-4444', avatar: 'EH', status: 'active', joined: '2023' },
  { id: 'seed-vol-8', name: 'Andrew Pratama', role: 'Worship Team', email: 'andrew.p@email.com', phone: '+62 813-5555-6666', avatar: 'AP', status: 'inactive', joined: '2021' },
]

const defaultHome = {
  heroBadge: 'Welcome to GKI Menteng',
  heroTitle: 'A Place of',
  heroHighlight: 'Faith',
  heroTitleEnd: 'Hope & Community',
  heroSubtitle:
    'Growing together in the grace of God. Discover how our church family is making a difference in Jakarta and beyond.',
  totalMembers: 850,
  weeklyAttendance: 620,
  ctaTitle: 'Join Our Volunteer Family',
  ctaText:
    "Use your gifts to serve God and our community. There's a place for everyone at GKI Menteng.",
  newsBadge: 'Stay Informed',
  newsTitle: 'Church News & Updates',
  newsDescription: 'The latest happenings, announcements, and stories from our church community.',
  calendarBadge: 'Mark Your Calendar',
  calendarTitle: 'Event Calendar',
  calendarDescription: 'Worship services, fellowship gatherings, and special events for our church family.',
  volunteersBadge: 'Serve With Us',
  volunteersTitle: 'Our Volunteers',
  volunteersDescription: 'The heartbeat of our church. Meet the dedicated people who make ministry happen every week.',
  eventsButton: 'View Upcoming Events',
  aboutButton: 'Learn About Us',
  featuredBadge: 'Latest Updates',
  featuredTitle: 'Featured News',
  featuredLink: 'View All',
  volunteerButton: 'Become a Volunteer',
}

const sortByDateDesc = (items) =>
  [...items].sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')))

const sortByDateAsc = (items) =>
  [...items].sort((a, b) => String(a.date ?? '').localeCompare(String(b.date ?? '')))

const sortByName = (items) =>
  [...items].sort((a, b) => String(a.name ?? '').localeCompare(String(b.name ?? '')))

const stripMeta = (data) => {
  const clean = { ...data }
  delete clean.id
  delete clean.createdAt
  delete clean.updatedAt
  return clean
}

export const useChurchStore = defineStore('church', () => {
  const news = ref([])
  const events = ref([])
  const volunteers = ref([])
  const home = ref(null)

  const loading = ref(false)
  const loaded = ref(false)
  const error = ref('')

  // Keep preview content available before Firestore is configured or loaded. Once
  // Firestore responds, its collection is authoritative, including when empty.
  const useStarterContent = computed(() => !isFirebaseConfigured || !loaded.value)
  const displayNews = computed(() => (useStarterContent.value ? defaultNews : news.value))
  const displayEvents = computed(() => (useStarterContent.value ? defaultEvents : events.value))
  const displayVolunteers = computed(() =>
    useStarterContent.value ? defaultVolunteers : volunteers.value,
  )
  const displayHome = computed(() => ({ ...defaultHome, ...home.value }))

  const featuredNews = computed(() => displayNews.value.filter((item) => item.featured).slice(0, 2))

  const stats = computed(() => ({
    totalMembers: Number(displayHome.value.totalMembers) || 0,
    activeVolunteers: displayVolunteers.value.filter((volunteer) => volunteer.status === 'active')
      .length,
    upcomingEvents: displayEvents.value.length,
    weeklyAttendance: Number(displayHome.value.weeklyAttendance) || 0,
  }))

  const setCollection = (name, items) => {
    if (name === 'news') news.value = sortByDateDesc(items)
    if (name === 'events') events.value = sortByDateAsc(items)
    if (name === 'volunteers') volunteers.value = sortByName(items)
  }

  const refreshCollection = async (name) => {
    const firestore = await getDb()
    if (!firestore) return

    const snapshot = await firestore.getDocs(firestore.collection(firestore.db, name))
    setCollection(
      name,
      snapshot.docs.map((document) => ({ id: document.id, ...document.data() })),
    )
  }

  const refreshHome = async () => {
    const firestore = await getDb()
    if (!firestore) return

    const snapshot = await firestore.getDoc(firestore.doc(firestore.db, 'site', 'home'))
    home.value = snapshot.exists() ? snapshot.data() : null
  }

  const fetchAll = async ({ force = false } = {}) => {
    if (loaded.value && !force) return
    loading.value = true
    error.value = ''

    try {
      const firestore = await getDb()
      if (!firestore) {
        loaded.value = true
        return
      }

      const [newsSnapshot, eventsSnapshot, volunteersSnapshot, homeSnapshot] = await Promise.all([
        firestore.getDocs(firestore.collection(firestore.db, 'news')),
        firestore.getDocs(firestore.collection(firestore.db, 'events')),
        firestore.getDocs(firestore.collection(firestore.db, 'volunteers')),
        firestore.getDoc(firestore.doc(firestore.db, 'site', 'home')),
      ])

      setCollection('news', newsSnapshot.docs.map((document) => ({ id: document.id, ...document.data() })))
      setCollection('events', eventsSnapshot.docs.map((document) => ({ id: document.id, ...document.data() })))
      setCollection(
        'volunteers',
        volunteersSnapshot.docs.map((document) => ({ id: document.id, ...document.data() })),
      )
      home.value = homeSnapshot.exists() ? homeSnapshot.data() : null
      loaded.value = true
    } catch (err) {
      error.value = err?.message || 'Unable to load content from Firestore.'
    } finally {
      loading.value = false
    }
  }

  const addDocument = async (name, data) => {
    const firestore = await getDb()
    if (!firestore) throw new Error('Firestore is not configured.')

    const reference = await firestore.addDoc(firestore.collection(firestore.db, name), {
      ...stripMeta(data),
      createdAt: firestore.serverTimestamp(),
      updatedAt: firestore.serverTimestamp(),
    })
    await refreshCollection(name)
    return reference.id
  }

  const updateDocument = async (name, id, data) => {
    const firestore = await getDb()
    if (!firestore) throw new Error('Firestore is not configured.')

    await firestore.updateDoc(firestore.doc(firestore.db, name, id), {
      ...stripMeta(data),
      updatedAt: firestore.serverTimestamp(),
    })
    await refreshCollection(name)
  }

  const removeDocument = async (name, id) => {
    const firestore = await getDb()
    if (!firestore) throw new Error('Firestore is not configured.')

    await firestore.deleteDoc(firestore.doc(firestore.db, name, id))
    await refreshCollection(name)
  }

  const createNews = (data) => addDocument('news', data)
  const updateNews = (id, data) => updateDocument('news', id, data)
  const deleteNews = (id) => removeDocument('news', id)

  const createEvent = (data) => addDocument('events', data)
  const updateEvent = (id, data) => updateDocument('events', id, data)
  const deleteEvent = (id) => removeDocument('events', id)

  const createVolunteer = (data) => addDocument('volunteers', data)
  const updateVolunteer = (id, data) => updateDocument('volunteers', id, data)
  const deleteVolunteer = (id) => removeDocument('volunteers', id)

  const saveHomeContent = async (data) => {
    const firestore = await getDb()
    if (!firestore) throw new Error('Firestore is not configured.')

    await firestore.setDoc(
      firestore.doc(firestore.db, 'site', 'home'),
      { ...data, updatedAt: firestore.serverTimestamp() },
      { merge: true },
    )
    await refreshHome()
  }

  const seedStarterContent = async () => {
    const firestore = await getDb()
    if (!firestore) throw new Error('Firestore is not configured.')

    const [newsSnapshot, eventsSnapshot, volunteersSnapshot, homeSnapshot] = await Promise.all([
      firestore.getDocs(firestore.collection(firestore.db, 'news')),
      firestore.getDocs(firestore.collection(firestore.db, 'events')),
      firestore.getDocs(firestore.collection(firestore.db, 'volunteers')),
      firestore.getDoc(firestore.doc(firestore.db, 'site', 'home')),
    ])

    const batch = firestore.writeBatch(firestore.db)

    if (newsSnapshot.empty) {
      defaultNews.forEach((item) => {
        const reference = firestore.doc(firestore.collection(firestore.db, 'news'))
        batch.set(reference, {
          ...stripMeta(item),
          createdAt: firestore.serverTimestamp(),
          updatedAt: firestore.serverTimestamp(),
        })
      })
    }

    if (eventsSnapshot.empty) {
      defaultEvents.forEach((item) => {
        const reference = firestore.doc(firestore.collection(firestore.db, 'events'))
        batch.set(reference, {
          ...stripMeta(item),
          createdAt: firestore.serverTimestamp(),
          updatedAt: firestore.serverTimestamp(),
        })
      })
    }

    if (volunteersSnapshot.empty) {
      defaultVolunteers.forEach((item) => {
        const reference = firestore.doc(firestore.collection(firestore.db, 'volunteers'))
        batch.set(reference, {
          ...stripMeta(item),
          createdAt: firestore.serverTimestamp(),
          updatedAt: firestore.serverTimestamp(),
        })
      })
    }

    if (!homeSnapshot.exists()) {
      batch.set(firestore.doc(firestore.db, 'site', 'home'), {
        ...defaultHome,
        updatedAt: firestore.serverTimestamp(),
      })
    }

    await batch.commit()
    await fetchAll({ force: true })
  }

  return {
    news,
    events,
    volunteers,
    home,
    loading,
    loaded,
    error,
    displayNews,
    displayEvents,
    displayVolunteers,
    displayHome,
    featuredNews,
    stats,
    fetchAll,
    createNews,
    updateNews,
    deleteNews,
    createEvent,
    updateEvent,
    deleteEvent,
    createVolunteer,
    updateVolunteer,
    deleteVolunteer,
    saveHomeContent,
    seedStarterContent,
  }
})
