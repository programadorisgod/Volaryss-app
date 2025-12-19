import "@/components/CSS/login.css";
import loginImg from "@/assets/login-img.svg";
export const Login = () => {
  return (
    <>
      <section className="volaryss__login">
        <div className="container volaryss__login-main">
          <div className="volaryss__login-container">
            <form className="volaryss__login-form">
              <h1 className="volaryss__login-title">Inicio de sesión</h1>
              <label className="volaryss__login-label">
                Correo:
                <input
                  className="volaryss__login-input"
                  type="email"
                  placeholder="example@example.com"
                  required
                />
              </label>
              <label className="volaryss__login-label">
                Contraseña:
                <input
                  className="volaryss__login-input"
                  type="password"
                  placeholder="********"
                />
              </label>
              <div className="volaryss__login-button-container">
                <button className="volaryss__login-button">
                  Iniciar sesión
                </button>
              </div>
            </form>
            <div className="volaryss__login-image">
              <img src={loginImg} loading="lazy" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
