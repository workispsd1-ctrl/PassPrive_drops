// Markup for <Flow>, converted from design/canvas/project/Flow.dc.html.
// Static presentation board: the seven states of the deal tile side by side (internal preview page).
import { img } from '@/lib/images';
import { DropTile } from '@/components/drop-tile/DropTile';

export function FlowView() {
  return (
    <div className="pp flow-root">
      <div className="flow-head">
        <div>
          <p className="pp-chip">Redeem flow</p>
          <h1 className="flow-h">
            The redeem journey,
            <span className="pp-serif">start to sip.</span>
          </h1>
        </div>
        <p className="flow-lead">
          Seven states of one tile. Nothing opens over the page and nothing leaves it: the tile is the ticket.
        </p>
      </div>
      <div className="flow-row">
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n">1</span>
            <div>
              <p className="flow-t">Taps Redeem deal</p>
              <p className="flow-s">The offer, live on the page.</p>
            </div>
            <span className="flow-arrow" aria-hidden="true">
              <svg viewBox="0 0 38 38">
                <path d="M12 19h14M21 14l5 5-5 5" />
              </svg>
            </span>
          </div>
          <DropTile initialStep="deal" />
        </div>
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n">2</span>
            <div>
              <p className="flow-t">Mobile number and consent</p>
              <p className="flow-s">One field, one tick box.</p>
            </div>
            <span className="flow-arrow" aria-hidden="true">
              <svg viewBox="0 0 38 38">
                <path d="M12 19h14M21 14l5 5-5 5" />
              </svg>
            </span>
          </div>
          <DropTile initialStep="phone" />
        </div>
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n">3</span>
            <div>
              <p className="flow-t">6-digit SMS code</p>
              <p className="flow-s">Moves on by itself at the sixth digit.</p>
            </div>
            <span className="flow-arrow" aria-hidden="true">
              <svg viewBox="0 0 38 38">
                <path d="M12 19h14M21 14l5 5-5 5" />
              </svg>
            </span>
          </div>
          <DropTile initialStep="otp" />
        </div>
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n">4</span>
            <div>
              <p className="flow-t">Verified, PIN screen</p>
              <p className="flow-s">The merchant gives the PIN, the guest types it.</p>
            </div>
            <span className="flow-arrow" aria-hidden="true">
              <svg viewBox="0 0 38 38">
                <path d="M12 19h14M21 14l5 5-5 5" />
              </svg>
            </span>
          </div>
          <DropTile initialStep="code" />
        </div>
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n">5</span>
            <div>
              <p className="flow-t">Deal validated</p>
              <p className="flow-s">One deal per number a day at this restaurant.</p>
            </div>
          </div>
          <DropTile initialStep="used" />
        </div>
        <div className="flow-col">
          <div className="flow-cap">
            <span className="flow-n flow-n--edge">Edge</span>
            <div>
              <p className="flow-t">All codes claimed</p>
              <p className="flow-s">Sign-ups carry on for the next drops.</p>
            </div>
          </div>
          <DropTile initialStep="soldout" />
        </div>
      </div>
      <p className="flow-foot">
        <img src={img.coin.src} alt="" loading="lazy" decoding="async" />
        Every tile here is live: tap through any of them.
      </p>
    </div>
  );
}
