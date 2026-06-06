"use client";

import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen w-full overflow-hidden flex bg-background select-none">
      {/* Left Panel: Brand Imagery & Quote */}
      <div
        className="hidden lg:flex w-[45%] relative bg-primary-container flex-col justify-between p-xl bg-cover bg-center"
        style={{
          backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDJdHNS7H1LmXt3WHALsT20OBjEaqO1wjl6NAyIjET_Pc0qRz-r3rZ9-kXPR5HdVZqZegVfMD6rufJouH5Ga4X1Nylcz3gJ5TE-oafLqKMp85j8LV-o84W4vHaWYFwxEHJlZugH6KkObXnycdb9UUZHNikmWk7zFWFtx5bYK-8IDhEHnfDA7AnLgDTSwprVhvDlyuiAj2O7a24nz9fqeBPQTDaLkRlDCbqYYC7EeiOMEZm1vYtxxTxh0_lqQUIi-EGA0E2A1a8U1tXs')`,
        }}
      >
        {/* Forest green overlay */}
        <div className="absolute inset-0 bg-primary/60 mix-blend-multiply pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80 pointer-events-none"></div>

        {/* Top Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-sm hover:opacity-90 transition-opacity">
          <img
            alt="Grex Logo"
            className="h-10 w-10 brightness-0 invert"
            src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAGlElEQVR4AeycC2wURRjH/7PFtkhbHkIsdzyCUMCqQIuoWFHaojwsD0VjVEjEIIkmAgISIFSbgFQoKCSGlBRFUyNClFSsoqGtGFNQoJSnYgAV6AMqj8qjvbb0xm+OLnq9ae+299jb3k72u9n55vtm5//r3s7eZlMFGoolOWGSNSUx15KaeIDsDO3XWFMTuZGNdFwnO21JSSwhPblUT9SABG4Bdn7kvq40aJYlJeEqU9hXYJjGgASy3mDoqOVgwRhLOm4n68MYEknPNKq30wlRLTQL7e7m3DLA+Phwa2rCvKjwDqdo0AWMsSh3g7Wj/s6MYYHQbk1OfAPEoiVtUoDdkwZFW2MjdwBsDRjrilAtQruC9yw9I7YKJjIMLgCtqUMHhkd02geGFFlCKPoY2GRisteSPGRQc/1OAK2pg+8AlHzG4BLYPDHU2sRkMJSw7ZbRw7v/X/t/AEejA0fHrwEWB7NICTCwgVDseSBWaCq3AFqUhAUUMLLJb1YtEGCMJQlWarcD4M3Tki1RnWbthgBji2NHJfQQUQ6ALMy+nDFEC4dp7gkwICYsHMtEpNLtwQExtDODzNy0EXhJsFMio6JSABYOs2gkwCIEO4WBjdOYafRwn81fsFPA2TCfjRhqAxE7hYPHhppuX+kV7BRafU2AbSQq2NFtDItoY76ZBhZBAE0O3hAwAXpDj3JNgATBm80E6A09yjUBEgRvNhOgN/Qo1wRIELzZ/A6wrKAEWu1EfjF2525H3rqPkDU/HdPTpqJ3rMUbnX7L9TvAtsy8Y2Qk+vS04v57huL58VOQOXeJA+gHS95B35692jKk33KCEqBMLWMMU1LGoSBnC9Iee1wWoovPMABVOuLszE5/F88+oekNDDXd57XhAKoEMucswl29+qpN3WrDAoyMiMTCGa/qBk49sG4Ae40Zjtbs3qeSsfqTbFy+Uq3O1aV+8tExuq/OugF0odHMUX31Ctbm5uChFycir+i7Zr03m4wxJD+QdLOh02fQAlR5XK+tweuZS3H05HHV5VQPjx/i1A50I+gBCiCcc2zctlnsulh8f33fRDEEQEFt35GDonKxrjFdXHyBdBgGYNXlC1IuXaJjpP5AOQ0DkL7FgWKi6TiGAWjpcadUmFitpR0BcvoPoI8FTBiVIh2xtftEaYKPnYYAGN0pCrOemSaV/tsfJ6T+QDkNATBr3lJ06yxfbfcfOxwoVtLjBC3AiNvCkZQwAltWZ7f4+ErcH/6wt1gqLFBO3QC6e0p9ascebMnKRtKwES2yyP9xJ86eq2ixPxAdugH0VpytzoZVm9Z7O4zX+YYFOHdVBv4sP+s1AG8HMBzAWpsNszPTIb6+3or3Rb5hAIoF44ud32DMK89hW+G3GJs0GjtzPneYno/3gxKgOMvOVJZj/7FD2LwjD4vXrsDD0ydh7sq3cLqyDGFKGFbMXoy7+8U57P2FGZj59AvQo+gGsLWn0XFpSQ5gU+a8jDfXLENu/pcuq62d2514Zbw2XxeIugF0Uq+x0WhvxIatuS5ZekA0JEBBbuO2z5Cxfo3YdbJAQ3QC6DQTAzSCAaKhAYq/sd4QDQ9Qb4jtAqCeENsNwNYgTp841XHvKGJ8bX4H2NL9nq+FqOPJrokK859M/32sKtKhFhDFr5e6hnoIW56zDuLe0R9TaZcABSjx66X/+JEQ9n3xLuHyi7VbgH6hJRnUBCiBosVlAtRCSxJrApRA0eIKeYBaYMliCSCvk3WYPk8I8DqFc5zzJNSMcSUg2CkMzAToysYjj2CngHH5m4seDRHiQcRO/NcO+RvcIc7GE/l2sDzFdu1aEWAuJNBceH1lNStULv1y8grlfkxmbtoIbEJJSYMichrQ8DY4bDCLZwSIVWM90kWwA2BV4dHz1"
              + "o1NciAqh6PvVegd"}
          />
          <span className="font-sans text-headline-md font-bold text-on-primary tracking-tight">Grex</span>
        </Link>

        {/* Bottom Quote */}
        <div className="relative z-10 mt-auto">
          <p className="font-sans text-headline-md text-on-primary mb-lg leading-snug">
            "Collaboration isn't just about connecting tools, it's about aligning minds in a space designed for clarity."
          </p>
          <div className="flex items-center gap-sm">
            <div
              className="w-12 h-12 rounded-full bg-surface-container-high bg-cover bg-center border border-outline-variant/30 animate-pulse"
              style={{
                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJhnM8zLdcKfAaQAtwxYkenaBlo12Sm5P9PbNOEHBx45jGwGyLPoEeFWpa4Z2B1fAbg3yhTzp--vj4poQWt92h4WBQxwhLmUzX3MAfiHQY7vRG-HzkZtcenckxoclBJ3vy2PiHQeRH4xqt_CamEuwSUBFIILzZGrBOzYVQ3Afwhbwme6ONAT1zdpbocFfQyFcUkpmmCfCxBfW056iVF_qxWvvOkxGoSTYby5vOOISmh3Oa8U3k02EeopHps-_l1z4hOjKyZCD9WBoT')`,
              }}
            ></div>
            <div>
              <p className="font-sans text-label-md text-on-primary font-bold">Elena Rostova</p>
              <p className="font-sans text-body-sm text-primary-fixed-dim">VP of Product</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Auth Forms */}
      <div className="w-full lg:w-[55%] h-full bg-surface overflow-y-auto flex flex-col relative">
        {/* Mobile Header */}
        <div className="lg:hidden w-full px-margin-mobile py-sm flex items-center justify-between border-b border-outline-variant bg-surface/80 backdrop-blur-md sticky top-0 z-20">
          <Link href="/" className="flex items-center gap-xs hover:opacity-90 transition-opacity">
            <img
              alt="Grex Logo"
              className="h-8 w-8"
              src={"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAGlElEQVR4AeycC2wURRjH/7PFtkhbHkIsdzyCUMCqQIuoWFHaojwsD0VjVEjEIIkmAgISIFSbgFQoKCSGlBRFUyNClFSsoqGtGFNQoJSnYgAV6AMqj8qjvbb0xm+OLnq9ae+299jb3k72u9n55vtm5//r3s7eZlMFGoolOWGSNSUx15KaeIDsDO3XWFMTuZGNdFwnO21JSSwhPblUT9SABG4Bdn7kvq40aJYlJeEqU9hXYJjGgASy3mDoqOVgwRhLOm4n68MYEknPNKq30wlRLTQL7e7m3DLA+Phwa2rCvKjwDqdo0AWMsSh3g7Wj/s6MYYHQbk1OfAPEoiVtUoDdkwZFW2MjdwBsDRjrilAtQruC9yw9I7YKJjIMLgCtqUMHhkd02geGFFlCKPoY2GRisteSPGRQc/1OAK2pg+8AlHzG4BLYPDHU2sRkMJSw7ZbRw7v/X/t/AEejA0fHrwEWB7NICTCwgVDseSBWaCq3AFqUhAUUMLLJb1YtEGCMJQlWarcD4M3Tki1RnWbthgBji2NHJfQQUQ6ALMy+nDFEC4dp7gkwICYsHMtEpNLtwQExtDODzNy0EXhJsFMio6JSABYOs2gkwCIEO4WBjdOYafRwn81fsFPA2TCfjRhqAxE7hYPHhppuX+kV7BRafU2AbSQq2NFtDItoY76ZBhZBAE0O3hAwAXpDj3JNgATBm80E6A09yjUBEgRvNhOgN/Qo1wRIELzZ/A6wrKAEWu1EfjF2525H3rqPkDU/HdPTpqJ3rMUbnX7L9TvAtsy8Y2Qk+vS04v57huL58VOQOXeJA+gHS95B35692jKk33KCEqBMLWMMU1LGoSBnC9Iee1wWoovPMABVOuLszE5/F88+oekNDDXd57XhAKoEMucswl29+qpN3WrDAoyMiMTCGa/qBk49sG4Ae40Zjtbs3qeSsfqTbFy+Uq3O1aV+8tExuq/OugF0odHMUX31Ctbm5uChFycir+i7Zr03m4wxJD+QdLOh02fQAlR5XK+tweuZS3H05HHV5VQPjx/i1A50I+gBCiCcc2zctlnsulh8f33fRDEEQEFt35GDonKxrjFdXHyBdBgGYNXlC1IuXaJjpP5AOQ0DkL7FgWKi6TiGAWjpcadUmFitpR0BcvoPoI8FTBiVIh2xtftEaYKPnYYAGN0pCrOemSaV/tsfJ6T+QDkNATBr3lJ06yxfbfcfOxwoVtLjBC3AiNvCkZQwAltWZ7f4+ErcH/6wt1gqLFBO3QC6e0p9ascebMnKRtKwES2yyP9xJ86eq2ixPxAdugH0VpytzoZVm9Z7O4zX+YYFOHdVBv4sP+s1AG8HMBzAWpsNszPTIb6+3or3Rb5hAIoF44ud32DMK89hW+G3GJs0GjtzPneYno/3gxKgOMvOVJZj/7FD2LwjD4vXrsDD0ydh7sq3cLqyDGFKGFbMXoy7+8U57P2FGZj59AvQo+gGsLWn0XFpSQ5gU+a8jDfXLENu/pcuq62d2514Zbw2XxeIugF0Uq+x0WhvxIatuS5ZekA0JEBBbuO2z5Cxfo3YdbJAQ3QC6DQTAzSCAaKhAYq/sd4QDQ9Qb4jtAqCeENsNwNYgTp841XHvKGJ8bX4H2NL9nq+FqOPJrokK859M/32sKtKhFhDFr5e6hnoIW56zDuLe0R9TaZcABSjx66X/+JEQ9n3xLuHyi7VbgH6hJRnUBCiBosVlAtRCSxJrApRA0eIKeYBaYMliCSCvk3WYPk8I8DqFc5zzJNSMcSUg2CkMzAToysYjj2CngHH5m4seDRHiQcRO/NcO+RvcIc7GE/l2sDzFdu1aEWAuJNBceH1lNStULv1y8grlfkxmbtoIbEJJSYMichrQ8DY4bDCLZwSIVWM90kWwA2BV4dHz1"
                + "o1NciAqh6PvVegd"}
            />
            <span className="font-sans text-headline-sm font-bold text-primary ml-1">Grex</span>
          </Link>
        </div>

        {/* Form area */}
        <div className="flex-1 flex flex-col justify-center items-center px-margin-mobile py-xl md:px-margin-desktop lg:px-xl bg-surface">
          {children}
        </div>
      </div>
    </div>
  );
}
