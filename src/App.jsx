import { useEffect, useMemo, useState } from 'react'
import './App.css'

const USERS_API = 'https://jsonplaceholder.typicode.com/users'

function App() {
  const [users, setUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [companyFilter, setCompanyFilter] = useState('all')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchUsers() {
      try {
        setIsLoading(true)
        setError('')

        const response = await fetch(USERS_API, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Unable to load users. Please try again later.')
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while fetching users.')
        }
      } finally {
        setIsLoading(false)
      }
    }

    fetchUsers()

    return () => controller.abort()
  }, [])

  const companies = useMemo(() => {
    return [...new Set(users.map((user) => user.company.name))].sort()
  }, [users])

  const filteredUsers = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch) ||
        user.address.city.toLowerCase().includes(normalizedSearch)

      const matchesCompany =
        companyFilter === 'all' || user.company.name === companyFilter

      return matchesSearch && matchesCompany
    })
  }, [companyFilter, searchTerm, users])

  function clearFilters() {
    setSearchTerm('')
    setCompanyFilter('all')
  }

  return (
    <main className="directory-page">
      <section className="directory-shell" aria-labelledby="directory-title">
        <div className="directory-header">
          <div>
            <p className="eyebrow">JSONPlaceholder API</p>
            <h1 id="directory-title">User Directory</h1>
          </div>
          <span className="user-count">
            {isLoading ? 'Loading users...' : `${filteredUsers.length} users`}
          </span>
        </div>

        <div className="controls" aria-label="Directory filters">
          <label className="control">
            <span>Search</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by name, email, or city"
            />
          </label>

          <label className="control">
            <span>Company</span>
            <select
              value={companyFilter}
              onChange={(event) => setCompanyFilter(event.target.value)}
            >
              <option value="all">All companies</option>
              {companies.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="clear-button" onClick={clearFilters}>
            Clear Filter
          </button>
        </div>

        {isLoading && (
          <div className="status-card" role="status">
            Loading user data...
          </div>
        )}

        {!isLoading && error && (
          <div className="status-card error" role="alert">
            {error}
          </div>
        )}

        {!isLoading && !error && filteredUsers.length === 0 && (
          <div className="status-card">
            No users match your current search or filter.
          </div>
        )}

        {!isLoading && !error && filteredUsers.length > 0 && (
          <div className="user-grid">
            {filteredUsers.map((user) => (
              <article className="user-card" key={user.id}>
                <div className="avatar" aria-hidden="true">
                  {user.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </div>
                <div>
                  <h2>{user.name}</h2>
                  <p>
                    <strong>Email:</strong> {user.email}
                  </p>
                  <p>
                    <strong>Company:</strong> {user.company.name}
                  </p>
                  <p>
                    <strong>City:</strong> {user.address.city}
                  </p>
                  <a href={`tel:${user.phone}`}>{user.phone}</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
