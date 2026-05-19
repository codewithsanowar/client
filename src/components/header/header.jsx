import React, { useEffect, useMemo, useState } from 'react'
import './header.css'
import './header_search_icons.css'
import { Link, useNavigate } from 'react-router-dom'

import {
  RiAccountCircleFill,
  RiMenuLine,
  RiCloseLine,
  RiSearchLine
} from "react-icons/ri";

import { LuCodeXml } from "react-icons/lu";

import { UserData } from '../../context/Usercontext';
import api from '../../utils/axios.js';

// Suggestions source (Static Notes & Tutorials + Dynamic Courses fetched from DB)
const staticSearchData = [

  // Notes
  { type: 'note', title: 'Python Notes', value: 'Python Notes' },
  { type: 'note', title: 'C Notes', value: 'C Notes' },
  { type: 'note', title: 'Android Notes', value: 'Android Notes' },
  { type: 'note', title: 'Java Notes', value: 'Java Notes' },
  { type: 'note', title: 'HTML Notes', value: 'HTML Notes' },
  { type: 'note', title: 'CSS Notes', value: 'CSS Notes' },
  { type: 'note', title: 'DSA Notes', value: 'DSA Notes' },
  { type: 'note', title: 'JavaScript Notes', value: 'JavaScript Notes' },

  // Tutorials
  { type: 'tutorial', title: 'HTML Tutorial', value: 'HTML Tutorial' },
  { type: 'tutorial', title: 'CSS Tutorial', value: 'CSS Tutorial' },
  { type: 'tutorial', title: 'JavaScript Tutorial', value: 'JavaScript Tutorial' },
  { type: 'tutorial', title: 'Python Tutorial', value: 'Python Tutorial' },
  { type: 'tutorial', title: 'C Tutorial', value: 'C Tutorial' },
  { type: 'tutorial', title: 'React Tutorial', value: 'React Tutorial' },
  { type: 'tutorial', title: 'Java Tutorial', value: 'Java Tutorial' },
  { type: 'tutorial', title: 'C++ Tutorial', value: 'C++ Tutorial' },
  { type: 'tutorial', title: 'TypeScript Tutorial', value: 'TypeScript Tutorial' },
  { type: 'tutorial', title: 'Node.js Tutorial', value: 'Node.js Tutorial' },
  { type: 'tutorial', title: 'SQL Tutorial', value: 'SQL Tutorial' },
  { type: 'tutorial', title: 'Git Tutorial', value: 'Git Tutorial' },
  { type: 'tutorial', title: 'PHP Tutorial', value: 'PHP Tutorial' },
];

const Header = ({ isAuth }) => {

  const { user } = UserData();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [coursesForDropdown, setCoursesForDropdown] = useState([]);

  // FETCH COURSES
  useEffect(() => {

    let mounted = true;

    const load = async () => {

      try {

        const { data } = await api.get('/api/course/all');

        const dbCourses = data?.courses || [];

        if (!mounted) return;

        setCoursesForDropdown(
          dbCourses
            .map((c) => ({
              type: 'course',
              title: c?.title || '',
              value: c?.title || '',
            }))
            .filter((x) => x.title)
        );

      } catch (e) {

        if (!mounted) return;
        setCoursesForDropdown([]);

      }

    };

    load();

    return () => {
      mounted = false;
    };

  }, []);

  const normalizeText = (s) =>
    (s || '').toString().trim().toLowerCase();

  const levenshtein = (a, b) => {

    const m = a.length;
    const n = b.length;

    if (m === 0) return n;
    if (n === 0) return m;

    const dp = Array.from(
      { length: m + 1 },
      () => new Array(n + 1).fill(0)
    );

    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {

      for (let j = 1; j <= n; j++) {

        const cost = a[i - 1] === b[j - 1] ? 0 : 1;

        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );

      }

    }

    return dp[m][n];

  };

  const scoreItem = (item, rawQ) => {

    const title = normalizeText(item.title);
    const q = normalizeText(rawQ);

    if (!q) return 0;

    if (title.startsWith(q)) return 100;

    const qTokens = q.split(/\s+/).filter(Boolean);

    let tokenHits = 0;

    for (const t of qTokens) {

      if (t && title.includes(t)) tokenHits++;

    }

    if (tokenHits > 0) {

      return 50 + tokenHits * 5;

    }

    const titleWords = title.split(/\s+/).filter(Boolean);

    let best = Infinity;

    for (const t of qTokens) {

      for (const w of titleWords) {

        if (!t || !w) continue;

        const d = levenshtein(t, w);

        if (d < best) best = d;

      }

    }

    if (!isFinite(best)) return 0;

    const maxLen = Math.max(q.length, title.length);
    const threshold = Math.max(3, Math.floor(maxLen * 0.3));

    if (best <= threshold) {

      return 20 + Math.max(0, threshold - best);

    }

    return 0;

  };

  const filteredData = useMemo(() => {

    const q = query.trim();

    if (!q) return [];

    const searchData = [...coursesForDropdown, ...staticSearchData];

    const scored = searchData
      .map((item) => ({
        item,
        score: scoreItem(item, q)
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 12).map((x) => x.item);

  }, [query, coursesForDropdown]);

  const onSubmitSearch = (e) => {

    e?.preventDefault();

    const q = query.trim();

    if (!q) {

      navigate('/courses');
      setShowDropdown(false);

      return;

    }

    const normalizedQ = normalizeText(q);

    const searchData = [...coursesForDropdown, ...staticSearchData];

    const exact = searchData.find(
      (item) => normalizeText(item.title) === normalizedQ
    );

    if (exact) {

      if (exact.type === 'course') {

        navigate(`/courses?query=${encodeURIComponent(exact.value)}`);

      } else if (exact.type === 'note') {

        navigate('/notes');

      } else if (exact.type === 'tutorial') {

        navigate('/tutorials');

      }

      setShowDropdown(false);

      return;

    }

    const best = searchData
      .map((item) => ({
        item,
        score: scoreItem(item, q)
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)[0];

    if (best) {

      if (best.item.type === 'course') {

        navigate(`/courses?query=${encodeURIComponent(best.item.value)}`);

      } else if (best.item.type === 'note') {

        navigate('/notes');

      } else {

        navigate('/tutorials');

      }

    } else {

      navigate(`/courses?query=${encodeURIComponent(q)}`);

    }

    setShowDropdown(false);

  };

  const handleSelect = (item) => {

    setQuery(item.title);

    if (item.type === 'course') {

      navigate(`/courses?query=${encodeURIComponent(item.value)}`);

    } else if (item.type === 'note') {

      navigate('/notes');

    } else if (item.type === 'tutorial') {

      navigate('/tutorials');

    }

    setShowDropdown(false);

  };

  const searchPlaceholder = useMemo(
    () => 'Search courses...',
    []
  );

  return (

    <header className="navbar">

      <div className="nav-left">

        <div className="logo-box">

          <span className="logo-tag">
            <LuCodeXml />
          </span>

          <div className="logo">
            CodeWithSanowar
          </div>

        </div>

        {/* NAV LINKS */}
        <nav className={`nav-links ${isMenuOpen ? 'menu-open' : ''}`}>

          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            Home
          </Link>

          <Link to="/courses" onClick={() => setIsMenuOpen(false)}>
            Courses
          </Link>

          <Link to="/tutorials" onClick={() => setIsMenuOpen(false)}>
            Tutorials
          </Link>

          <Link to="/notes" onClick={() => setIsMenuOpen(false)}>
            Notes
          </Link>

          <Link to="/Contact" onClick={() => setIsMenuOpen(false)}>
            Contact
          </Link>

          {/* MOBILE AUTH */}
          <div className="mobile-auth">

            {isAuth ? (

              <Link
                to="/account"
                className="mobile-profile-btn"
                onClick={() => setIsMenuOpen(false)}
              >
                My Account
              </Link>

            ) : (

              <div className="mobile-auth-buttons">

                <Link
                  to="/login"
                  className="login-btn"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="register-btn"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Signup
                </Link>

              </div>

            )}

          </div>

        </nav>

      </div>

      <div className="nav-right">

        {/* SEARCH */}
        <div className="search-wrapper">

          <form className="search-box" onSubmit={onSubmitSearch}>

            <RiSearchLine className='search-icon' />

            <input
              type="text"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowDropdown(true);
              }}
              onFocus={() => setShowDropdown(true)}
              onBlur={() => {
                setTimeout(() => setShowDropdown(false), 200);
              }}
            />

          </form>

          {showDropdown && (

            <div className="search-dropdown">

              <div className="dropdown-heading">
                Top Searches
              </div>

              {filteredData.length > 0 ? (

                filteredData.map((item, index) => (

                  <div
                    key={index}
                    className="dropdown-item"
                    onClick={() => handleSelect(item)}
                  >

                    <RiSearchLine className='drop-icon' />

                    <div className={`dropdown-item-inner dropdown-item-inner--${item.type}`}>

                      <span className="dropdown-title-text">
                        {item.title}
                      </span>

                    </div>

                  </div>

                ))

              ) : (

                <div className="no-result">
                  No results found
                </div>

              )}

            </div>

          )}

        </div>

        {/* DESKTOP AUTH */}
        <div className="desktop-auth">

          {isAuth ? (

            <Link to="/account" className="profile-btn">

              {(() => {

                const photo = user?.photo || user?.avatar;

                if (photo) {

                  return (
                    <img
                      className="profile-avatar"
                      src={photo}
                      alt="Profile"
                      referrerPolicy="no-referrer"
                    />
                  );

                }

                const name = user?.name || '';
                const email = user?.email || '';
                const base = name || email;

                const initials = base
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((p) => p[0]?.toUpperCase())
                  .join('');

                if (initials) {

                  return (
                    <span className="profile-avatar-fallback">
                      {initials}
                    </span>
                  );

                }

                return <RiAccountCircleFill />;

              })()}

            </Link>

          ) : (

            <div className="auth-buttons">

              <Link to="/login" className="login-btn">
                Login
              </Link>

              <Link to="/register" className="register-btn">
                Signup
              </Link>

            </div>

          )}

        </div>

        {/* HAMBURGER */}
        <div
          className="hamburger"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >

          {isMenuOpen ? (
            <RiCloseLine size={28} />
          ) : (
            <RiMenuLine size={28} />
          )}

        </div>

      </div>

    </header>

  );

};

export default Header;