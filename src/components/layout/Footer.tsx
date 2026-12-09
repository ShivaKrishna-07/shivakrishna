import Link from "next/link";
import { footer } from "@/data/footer";
import Image from "next/image";

function Footer() {
  return (
    <footer
      id="footer"
      className="flex flex-col max-w-screen px-5 py-10 border-t border-fun-pink-darker z-5 bg-bg"
    >
      <div className="w-full max-w-4xl m-auto grid grid-cols-2 sm:grid-cols-3 justify-between items-start">
        {footer.columns.map((item, index) => {
          return (
            <div key={index} className="text-left mb-5 sm:mb-0">
              <h4 className="uppercase text-fun-gray text-sm font-bold">
                {item.title}
              </h4>
              <div>
                {item.links.map((item, index) => {
                  return (
                    <div key={index} className="my-4">
                      {item.leavesWebsite ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith("http") ? "_blank" : undefined}
                          rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="items-center flex "
                        >
                          {item.logo && (
                            <span className="footer-brand-logo">
                              <Image
                                src={item.logo}
                                alt=""
                                width={20}
                                height={20}
                                className={item.logo.endsWith("/x.svg") ? "footer-social-image-x" : undefined}
                              />
                            </span>
                          )}
                          {item.name}
                        </a>
                      ) : (
                        <Link href={item.link} className="items-center flex">
                          {item.logo && (
                            <span className="footer-brand-logo">
                              <Image src={item.logo} alt="" width={20} height={20} />
                            </span>
                          )}
                          <p className="whitespace-nowrap">{item.name}</p>

                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div className="max-w-4xl w-full m-auto mt-8 pt-8 sm:mt-4 sm:pt-4 text-center text-fun-gray border-t border-fun-pink-dark">
        <div className="flex flex-col items-center justify-center ">
          <div className="inline-flex items-center uppercase text-xs font-bold tracking-widest">
            Made with{" "}
            <div className="space-x-2 inline-flex items-center -mt-1 ml-3">
              <span>
                <Image
                  alt=""
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original-wordmark.svg"
                  width="40"
                  height={40}
                  className="invert"
                  title="NextJS"
                />
                <span className="sr-only">NextJS</span>
              </span>
              <span>
                <Image
                  alt=""
                  src="icons/tailwindcss.svg"
                  width="26"
                  height={26}
                  title="TailwindCSS"
                />
                <span className="sr-only">TailwindCSS</span>
              </span>
              <span>
                <Image
                  alt=""
                  src="icons/typescript.svg"
                  width="20"
                  height={20}
                  title="TypeScript"
                />
                <span className="sr-only">Type Script</span>
              </span>
            </div>
          </div>
          <div className="mt-2 text-xs ">
            Made by{" "}
            <a
              href="mailto:shivakrishna6032@gmail.com"
              className="text-fun-gray-light font-medium"
            >
              Shiva Krishna
            </a>
            . All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
