import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';

const services = [
    { img: '/img/services/s1.png', title: 'Hardware Tech', desc: 'Expert in hardware technical troubleshooting, repairs and optimization.' },
    { img: '/img/services/s2.png', title: 'UI/UX Design', desc: 'Designing intuitive and visually appealing interfaces that enhance user experience.' },
    { img: '/img/services/s3.png', title: 'Web Design', desc: 'Creating visually stunning and responsive web layouts that captivate and engage users.' },
    { img: '/img/services/s4.png', title: 'Web Development', desc: 'Crafting great, scalable websites tailored to user needs and modern standards.' },
];

const projects = [
    {
        img: '/img/portfolio/ARDS.png',
        title: 'Archive Records Digitization System',
        desc: 'Document Scanner with Deep Learning Algorithms',
        href: 'https://github.com/K-Arellano/Archive-Records-Digitization-System',
        filter: 'latest',
    },
    {
        img: '/img/portfolio/PRT.png',
        title: 'Pronunciation Rater',
        desc: 'With Deep Learning Algorithms',
        href: 'https://drive.google.com/file/d/1bA_EnKcoW19P1jM4qrKFQq6pZCBOCnYC/view?usp=drive_link',
        filter: 'upcoming',
    },
];

const filters = ['all', 'popular', 'latest', 'following', 'upcoming'];

export default function Home() {
    const { flash } = usePage().props;
    const [activeFilter, setActiveFilter] = useState('all');
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [navOpen, setNavOpen] = useState(false);

    const visibleProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.filter === activeFilter);

    function handleSubmit(e) {
        e.preventDefault();
        router.post('/contact', form, {
            onSuccess: () => setForm({ name: '', email: '', message: '' }),
        });
    }

    return (
        <>
            {/* Header */}
            <header className="header_area">
                <div className="main_menu">
                    <nav className="navbar navbar-expand-lg navbar-light">
                        <div className="container">
                            <button
                                className="navbar-toggler"
                                type="button"
                                onClick={() => setNavOpen(o => !o)}
                                aria-label="Toggle navigation"
                            >
                                <span className="icon-bar"></span>
                                <span className="icon-bar"></span>
                                <span className="icon-bar"></span>
                            </button>
                            <div className={`collapse navbar-collapse offset${navOpen ? ' show' : ''}`}>
                                <ul className="nav navbar-nav menu_nav justify-content-end">
                                    <li className="nav-item active">
                                        <a className="nav-link" href="/">Home</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>

            {/* Banner */}
            <section className="home_banner_area">
                <div className="banner_inner">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7">
                                <div className="banner_content">
                                    <h3 className="text-uppercase">Hello</h3>
                                    <h1 className="text-uppercase">I am Ken Arellano</h1>
                                    <h5 className="text-uppercase">IT Specialist</h5>
                                    <div className="d-flex align-items-center">
                                        <a className="primary_btn tr-bg" href="https://github.com/K-Arellano" target="_blank" rel="noreferrer">
                                            <span>Github</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-5">
                                <div className="home_right_img">
                                    <img src="/img/banner/Fes.png" alt="Ken Arellano" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About */}
            <section className="about_area section_gap">
                <div className="container">
                    <div className="row justify-content-start align-items-center">
                        <div className="col-lg-5">
                            <div className="about_img">
                                <img src="/img/about-us.png" alt="About Ken" />
                            </div>
                        </div>
                        <div className="offset-lg-1 col-lg-5">
                            <div className="main_title text-left">
                                <h2>Introduction</h2>
                                <p>
                                    Hello! I'm Ken Arellano, but you may call me Kean, a dedicated IT Specialist and passionate programmer,
                                    constantly driven by the pursuit of knowledge and growth in the tech field. With a strong background in
                                    Information Security and hands-on expertise across various digital projects, I bring a blend of technical
                                    acumen and creative problem-solving to every endeavor. Each day is a new step in my journey to master
                                    emerging technologies and craft impactful solutions. Whether optimizing systems or exploring the latest in
                                    web development, I'm committed to excellence and continuous improvement. Let's connect and build the future together!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Brand / Experience */}
            <section className="brand_area section_gap_bottom">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="offset-lg-2 col-lg-4 col-md-6">
                            <div className="client-info">
                                <div className="d-flex mb-50">
                                    <span className="lage">1.4</span>
                                    <span className="smll">Years Experience Working</span>
                                </div>
                                <div className="call-now d-flex">
                                    <div>
                                        <span className="fa fa-phone"></span>
                                    </div>
                                    <div className="ml-15">
                                        <p>call me now</p>
                                        <h3>(+63)991-7142-021</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services */}
            <section className="features_area">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8 text-center">
                            <div className="main_title">
                                <h2>Service Offers</h2>
                                <p>
                                    Here are the services that I can offer to the team.<br />
                                    Gained through experiences and learnings from school all the way to the professional scene.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="row feature_inner">
                        {services.map(s => (
                            <div className="col-lg-3 col-md-6" key={s.title}>
                                <div className="feature_item">
                                    <img src={s.img} alt={s.title} />
                                    <h4>{s.title}</h4>
                                    <p>{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio */}
            <section className="portfolio_area" id="portfolio">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="main_title text-left">
                                <h2>Quality Work<br />Recently Done Projects</h2>
                            </div>
                        </div>
                    </div>
                    <div className="filters portfolio-filter">
                        <ul>
                            {filters.map(f => (
                                <li
                                    key={f}
                                    className={activeFilter === f ? 'active' : ''}
                                    onClick={() => setActiveFilter(f)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="filters-content">
                        <div className="row portfolio-grid justify-content-center">
                            {visibleProjects.map(p => (
                                <div className="col-lg-4 col-md-6" key={p.title}>
                                    <div className="portfolio_box">
                                        <div className="single_portfolio">
                                            <img className="img-fluid w-100" src={p.img} alt={p.title} />
                                            <div className="overlay"></div>
                                            <a href={p.href} target="_blank" rel="noreferrer">
                                                <div className="icon">
                                                    <span className="lnr lnr-cross"></span>
                                                </div>
                                            </a>
                                        </div>
                                        <div className="short_info">
                                            <h4>{p.title}</h4>
                                            <p>{p.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer_area">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-12">
                            <div className="footer_top flex-column">
                                <div className="footer_logo">
                                    <h4>Follow Me</h4>
                                </div>
                                <div className="footer_social">
                                    <a href="https://web.facebook.com/kean.arellano.39" target="_blank" rel="noreferrer">
                                        <i className="fa fa-facebook"></i>
                                    </a>
                                    <a href="https://x.com/NoobieSpark" target="_blank" rel="noreferrer">
                                        <i className="fa fa-twitter"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}
