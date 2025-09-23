import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <h3 className="text-xl font-bold">
              <span className="text-saffron-700">Master</span>
              <span className="text-saffron-500">G</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Connecting students with the best tutors across India for quality
              education.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-3">For Students</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#">Find Tutors</Link>
              </li>
              <li>
                <Link href="#">Subjects</Link>
              </li>
              <li>
                <Link href="#">Online Classes</Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">For Tutors</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#">Become a Tutor</Link>
              </li>
              <li>
                <Link href="#">Resources</Link>
              </li>
              <li>
                <Link href="#">Guidelines</Link>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Support</div>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#">Help Center</Link>
              </li>
              <li>
                <Link href="#">Contact Us</Link>
              </li>
              <li>
                <Link href="#">Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © 2025 MasterG. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
