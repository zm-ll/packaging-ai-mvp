import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">包</span>
          <span>包装升级诊断</span>
        </Link>
        <nav className="nav-links">
          <Link href="/cases">案例</Link>
          <Link href="/diagnosis">免费诊断</Link>
          <Link href="/pricing">服务价格</Link>
          <Link href="/contact">联系方式</Link>
          <Link href="/admin/login">后台</Link>
        </nav>
      </div>
    </header>
  );
}
