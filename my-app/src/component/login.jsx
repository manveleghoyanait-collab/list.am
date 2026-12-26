import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import { FaFacebookF, FaVk, FaYandex, FaAt } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { BsPatchCheckFill } from "react-icons/bs";

const socials = [
  { name: "Google", Icon: FcGoogle, style: "bg-white text-5xl" },
  { name: "Facebook", Icon: FaFacebookF, style: "bg-[#0866ff] text-white text-2xl" },
  { name: "Mail.ru", Icon: FaAt, style: "bg-[#005ff9] text-[#ff9e00] text-3xl" },
  { name: "VK", Icon: FaVk, style: "bg-[#0077ff] text-white text-3xl" },
  { name: "Yandex", Icon: FaYandex, style: "bg-[#fc3f1d] text-white text-2xl" },
];

const field =
  "h-[62px] w-full rounded-[10px] border px-4 text-lg outline-none placeholder:text-gray-400 focus:border-black focus:bg-white";

const button = "w-full rounded-[10px] text-lg font-medium transition hover:brightness-95";

export default function Login() {
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  // Հետևում է՝ օգտատերը մուտք գործած է, թե ոչ
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const handleGoogleLogin = async () => {
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      // Եթե օգտատերն ինքն է փակել պատուհանը, սխալ ցույց չենք տալիս
      if (
        err.code === "auth/popup-closed-by-user" ||
        err.code === "auth/cancelled-popup-request"
      ) return;
      console.error(err);
      setError(`Մուտքը չհաջողվեց (${err.code})`);
    }
  };

  if (user) {
    return (
      <main className="min-h-screen bg-white px-4 py-14">
        <div className="mx-auto w-full max-w-[475px] text-center">
          {user.photoURL && (
            <img
              src={user.photoURL}
              alt=""
              referrerPolicy="no-referrer"
              className="mx-auto mb-4 size-20 rounded-full"
            />
          )}
          <h1 className="text-2xl font-bold">{user.displayName}</h1>
          <p className="mb-6 text-gray-500">{user.email}</p>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className={`${button} h-[55px] bg-blue-50 text-[#0077ff]`}
          >
            Դուրս գալ
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white px-4 py-14">
      <div className="mx-auto w-full max-w-[475px] text-center">
        <h1 className="mb-7 text-2xl font-bold">List.am Մուտք</h1>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
          <input
            type="text"
            placeholder="Հեռախոս կամ էլ.փոստ"
            aria-label="Հեռախոս կամ էլ.փոստ"
            className={`${field} border-gray-200 bg-gray-100`}
            autoFocus
          />

          <div className="relative">
            <input
              type="password"
              placeholder="Գաղտնաբառ"
              aria-label="Գաղտնաբառ"
              className={`${field} border-gray-200 bg-gray-100 pr-32`}
            />
            <a href="#" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
              Մոռացե՞լ եք
            </a>
          </div>

          <button type="submit" className={`${button} h-[58px] bg-[#0077ff] text-white`}>
            Մուտք
          </button>
        </form>

        <div className="mt-20 inline-flex items-center gap-2 rounded-lg bg-green-50 px-2 py-1.5">
          <BsPatchCheckFill className="text-lg text-green-600" />
          <span>Հաստատված օգտատեր</span>
        </div>

        <p className="mt-3 text-lg">Առանձնացեք imID նշանով</p>

        <button type="button" className={`${button} mt-5 h-[62px] bg-[#062f33] text-white`}>
          Մուտք <span className="text-2xl font-normal">im</span>
          <span className="text-2xl font-bold text-green-400">ID</span> -ով
        </button>

        <p className="my-5 text-lg">կամ</p>

        <div className="flex justify-between">
          {socials.map(({ name, Icon, style }) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              onClick={name === "Google" ? handleGoogleLogin : undefined}
              className={`flex size-[50px] cursor-pointer items-center justify-center rounded-full ${style}`}
            >
              <Icon />
            </button>
          ))}
        </div>

        {error && <p role="alert" className="mt-4 text-red-600">{error}</p>}

        <p className="mb-4 mt-8 text-lg">Դեռ գրանցված չե՞ք</p>

        <button type="button" className={`${button} h-[55px] bg-blue-50 text-[#0077ff]`}>
          Գրանցում
        </button>
      </div>
    </main>
  );
}