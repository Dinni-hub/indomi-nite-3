 Lihat Status Pesanan
                </button>
              </>
            ) : (
              <>
                <p className="text-[#3D2B1F]/60 font-bold">Tidak ada pesanan aktif</p>
                <p className="text-xs text-[#3D2B1F]/40 mt-1">Keinginan makan malam Anda akan muncul di sini.</p>
                <button 
                  onClick={() => setActiveTab('home')}
                  className="mt-8 px-8 py-3 bg-[#3D2B1F] text-white rounded-xl font-bold text-sm"
                >
                  Pesan Sekarang
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === 'promo' && (
        <div className="px-6 pt-4 flex-1 flex flex-col overflow-y-auto pb-40">
          <h2 className="text-3xl font-serif text-[#3D2B1F] mb-6">Promo Spesial</h2>
          <div className="flex-1 flex flex-col items-center justify-center text-center pb-20">
            <div className="h-24 w-24 rounded-full bg-[#3D2B1F]/5 flex items-center justify-center text-[#3D2B1F]/20 mb-4">
              <Tag size={48} />
            </div>
            <div className="max-w-[280px]">
              <h3 className="text-[#3D2B1F] font-bold text-lg mb-2">Halo, Sobat Indomi! 👋</h3>
              <p className="text-sm text-[#3D2B1F]/60 leading-relaxed">
                Maaf ya, saat ini belum ada promo yang tersedia untukmu. 
                Tapi tenang saja, pantau terus halaman ini untuk kejutan menarik lainnya!
              </p>
            </div>
            <button 
              onClick={() => setActiveTab('home')}
              className="mt-8 px-8 py-3 bg-[#3D2B1F] text-white rounded-xl font-bold text-sm"
            >
              Kembali ke Menu
            </button>
          </div>
        </div>
      )}

      {activeTab === 'profile' && (
        <div className="px-6 pt-4 flex-1 flex flex-col overflow-y-auto pb-40">
          {!profileSubView ? (
            <>
              <h2 className="text-3xl font-serif text-[#3D2B1F] mb-8">Profil</h2>
              <div className="flex flex-col items-center mb-10">
                <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white shadow-xl mb-4">
                  <img src="https://picsum.photos/seed/user/200/200" className="w-full h-full object-cover" alt="Profile" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-xl font-bold text-[#3D2B1F]">{userProfile.name}</h3>
                <p className="text-sm text-[#3D2B1F]/50">{userProfile.email}</p>
              </div>
              <div className="space-y-4 pb-36">
                {[
                  { name: 'Pengaturan Akun', icon: <Settings size={20} /> },
                  { name: 'Metode Pembayaran', icon: <CreditCard size={20} /> },
                  { name: 'Alamat Pengiriman', icon: <MapPin size={20} /> },
                  { name: 'Notifikasi', icon: <BellRing size={20} /> },
                  { name: 'Pusat Bantuan', icon: <HelpCircle size={20} /> }
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setProfileSubView(item.name)}
                    className="bg-white p-5 rounded-2xl flex items-center justify-between border border-[#3D2B1F]/5 shadow-sm cursor-pointer hover:bg-stone-50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-[#3D2B1F]/40">{item.icon}</div>
                      <span className="font-bold text-[#3D2B1F] text-sm md:text-base">{item.name}</span>
                    </div>
                    <ChevronDown size={18} className="text-[#3D2B1F]/30 -rotate-90" />
                  </motion.div>
                ))}
                
                <motion.button 
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    showNotification("Anda telah keluar.");
                    if (onLogout) onLogout();
                  }}
                  className="w-full mt-4 p-5 rounded-2xl flex items-center justify-center gap-3 bg-red-50 text-red-600 font-bold border border-red-100"
                >
                  <LogOut size={20} />
                  Keluar Akun
                </motion.button>
              </div>
            </>
          ) : (
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-4 mb-8">
                <button 
                  onClick={() => setProfileSubView(null)}
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-white border border-[#3D2B1F]/5 shadow-sm"
                >
                  <ArrowLeft size={20} />
                </button>
                <h2 className="text-2xl font-serif text-[#3D2B1F]">{profileSubView}</h2>
              </div>

              {profileSubView === 'Pengaturan Akun' && (
                <div className="space-y-6 pb-36">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2">Nama Lengkap</label>
                    <input 
                      type="text" 
                      value={userProfile.name} 
                      onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
                      className="w-full h-14 bg-white rounded-2xl px-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2">Email</label>
                    <input 
                      type="email" 
                      value={userProfile.email} 
                      onChange={(e) => setUserProfile({...userProfile, email: e.target.value})}
                      className="w-full h-14 bg-white rounded-2xl px-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2">Nomor Telepon</label>
                    <input 
                      type="tel" 
                      value={userProfile.phone} 
                      onChange={(e) => setUserProfile({...userProfile, phone: e.target.value})}
                      className="w-full h-14 bg-white rounded-2xl px-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10" 
                    />
                  </div>
                  <button 
                    onClick={() => {
                      showNotification("Profil berhasil diperbarui!");
                      setProfileSubView(null);
                    }}
                    className="w-full h-16 bg-[#3D2B1F] text-white rounded-2xl font-bold shadow-lg mt-4 active:scale-95 transition-transform"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              )}

              {profileSubView === 'Metode Pembayaran' && (
                <div className="space-y-4 pb-36">
                  <div 
                    onClick={() => setSelectedPaymentMethod('qris')}
                    className={`p-5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${selectedPaymentMethod === 'qris' ? 'bg-[#3D2B1F] text-white border-[#3D2B1F] shadow-lg' : 'bg-white text-[#3D2B1F] border-[#3D2B1F]/5 shadow-sm'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${selectedPaymentMethod === 'qris' ? 'bg-white/10' : 'bg-blue-50 text-blue-600'}`}>
                        <QrCode size={24} />
                      </div>
                      <div>
                        <p className="font-bold">QRIS</p>
                        <p className={`text-xs ${selectedPaymentMethod === 'qris' ? 'text-white/60' : 'text-[#3D2B1F]/40'}`}>Scan & Bayar</p>
                      </div>
                    </div>
                    {selectedPaymentMethod === 'qris' ? <CheckCircle size={20} /> : <div className="text-[#D4AF37] text-xs font-bold">PILIH</div>}
                  </div>
                  <div 
                    onClick={() => setSelectedPaymentMethod('cash')}
                    className={`p-5 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${selectedPaymentMethod === 'cash' ? 'bg-[#3D2B1F] text-white border-[#3D2B1F] shadow-lg' : 'bg-white text-[#3D2B1F] border-[#3D2B1F]/5 shadow-sm'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${selectedPaymentMethod === 'cash' ? 'bg-white/10' : 'bg-green-50 text-green-600'}`}>
                        <Banknote size={24} />
                      </div>
                      <div>
                        <p className="font-bold">Tunai (Cash)</p>
                        <p className={`text-xs ${selectedPaymentMethod === 'cash' ? 'text-white/60' : 'text-[#3D2B1F]/40'}`}>Bayar di Tempat</p>
                      </div>
                    </div>
                    {selectedPaymentMethod === 'cash' ? <CheckCircle size={20} /> : <div className="text-[#D4AF37] text-xs font-bold">PILIH</div>}
                  </div>
                </div>
              )}

              {profileSubView === 'Alamat Pengiriman' && (
                <div className="space-y-4 pb-36 relative">
                  {addresses.map((addr) => (
                    <div 
                      key={addr.id} 
                      className={`p-5 rounded-2xl border transition-all ${addr.isMain ? 'bg-white border-[#3D2B1F]/20 shadow-md ring-2 ring-[#3D2B1F]/5' : 'bg-white border-[#3D2B1F]/5 shadow-sm opacity-80'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Home size={16} className={addr.isMain ? "text-[#D4AF37]" : "text-[#3D2B1F]/30"} />
                          <span className={`font-bold ${addr.isMain ? 'text-[#3D2B1F]' : 'text-[#3D2B1F]/60'}`}>{addr.label}</span>
                        </div>
                        {addr.isMain ? (
                          <div className="bg-[#3D2B1F] text-white text-[8px] font-bold px-2 py-0.5 rounded-full">UTAMA</div>
                        ) : (
                          <button 
                            onClick={() => {
                              const updated = addresses.map(a => ({
                                ...a,
                                isMain: a.id === addr.id
                              }));
                              setAddresses(updated);
                              onAddressChange(addr.detail);
                              showNotification(`Alamat ${addr.label} dipilih sebagai utama.`);
                            }}
                            className="text-[9px] font-bold text-[#D4AF37] border border-[#D4AF37]/30 px-2 py-0.5 rounded-full hover:bg-[#D4AF37] hover:text-white transition-colors"
                          >
                            PILIH
                          </button>
                        )}
                      </div>
                      <p className={`text-sm leading-relaxed ${addr.isMain ? 'text-[#3D2B1F]/80' : 'text-[#3D2B1F]/40'}`}>{addr.detail}</p>
                      <div className="flex gap-4 mt-4 pt-4 border-t border-[#3D2B1F]/5">
                        <button 
                          onClick={() => showNotification('Fitur ubah alamat akan segera hadir.')}
                          className="text-xs font-bold text-[#3D2B1F]/60 hover:text-[#3D2B1F] transition-colors"
                        >
                          Ubah
                        </button>
                        {!addr.isMain && (
                          <button 
                            onClick={() => {
                              setAddresses(addresses.filter(a => a.id !== addr.id));
                            }}
                            className="text-xs font-bold text-red-500/60"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={() => setIsAddingAddress(true)}
                    className="w-full h-16 border-2 border-dashed border-[#3D2B1F]/20 rounded-2xl font-bold text-[#3D2B1F]/60 flex items-center justify-center gap-2 active:scale-95 transition-transform"
                  >
                    <Plus size={20} /> Tambah Alamat Baru
                  </button>

                  <AnimatePresence>
                    {isAddingAddress && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end justify-center"
                      >
                        <motion.div 
                          initial={{ y: "100%" }}
                          animate={{ y: 0 }}
                          exit={{ y: "100%" }}
                          className="w-full max-w-[430px] bg-[#F5F2EA] rounded-t-[3rem] p-8 shadow-2xl"
                        >
                          <div className="flex items-center justify-between mb-8">
                            <h3 className="text-2xl font-serif text-[#3D2B1F]">Tambah Alamat</h3>
                            <button 
                              onClick={() => setIsAddingAddress(false)}
                              className="h-10 w-10 rounded-full bg-white flex items-center justify-center shadow-sm"
                            >
                              <Plus size={20} className="rotate-45" />
                            </button>
                          </div>
                          
                          <div className="space-y-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2">Label Alamat (Rumah, Kantor, dll)</label>
                              <input 
                                type="text" 
                                placeholder="Contoh: Kantor"
                                value={newAddressForm.label}
                                onChange={(e) => setNewAddressForm({...newAddressForm, label: e.target.value})}
                                className="w-full h-14 bg-white rounded-2xl px-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10" 
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2">Alamat Lengkap</label>
                              <textarea 
                                placeholder="Masukkan alamat lengkap Anda..."
                                value={newAddressForm.detail}
                                onChange={(e) => setNewAddressForm({...newAddressForm, detail: e.target.value})}
                                className="w-full h-32 bg-white rounded-2xl p-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10 resize-none" 
                              />
                            </div>
                            <button 
                              onClick={() => {
                                if (!newAddressForm.label || !newAddressForm.detail) {
                                  return showNotification("Mohon isi semua data alamat.");
                                }
                                const newAddr = {
                                  id: Date.now(),
                                  label: newAddressForm.label,
                                  detail: newAddressForm.detail,
                                  isMain: false
                                };
                                setAddresses([...addresses, newAddr]);
                                setIsAddingAddress(false);
                                setNewAddressForm({ label: '', detail: '' });
                                showNotification("Alamat baru ditambahkan!");
                              }}
                              className="w-full h-16 bg-[#3D2B1F] text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform"
                            >
                              Simpan Alamat
                            </button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {profileSubView === 'Notifikasi' && (
                <div className="space-y-4 pb-36">
                  {[
                    { key: 'promo', title: 'Promo & Penawaran', desc: 'Dapatkan info diskon terbaru' },
                    { key: 'status', title: 'Status Pesanan', desc: 'Update real-time pesananmu' },
                    { key: 'newsletter', title: 'Email Newsletter', desc: 'Berita kuliner mingguan' }
                  ].map((notif) => (
                    <div key={notif.key} className="bg-white p-5 rounded-2xl border border-[#3D2B1F]/5 shadow-sm flex items-center justify-between">
                      <div>
                        <p className="font-bold text-[#3D2B1F]">{notif.title}</p>
                        <p className="text-xs text-[#3D2B1F]/40">{notif.desc}</p>
                      </div>
                      <div 
                        onClick={() => setNotifSettings({...notifSettings, [notif.key]: !notifSettings[notif.key as keyof typeof notifSettings]})}
                        className={`h-6 w-12 rounded-full relative p-1 cursor-pointer transition-colors ${notifSettings[notif.key as keyof typeof notifSettings] ? 'bg-[#3D2B1F]' : 'bg-[#3D2B1F]/10'}`}
                      >
                        <motion.div 
                          animate={{ x: notifSettings[notif.key as keyof typeof notifSettings] ? 24 : 0 }}
                          className="h-4 w-4 bg-white rounded-full shadow-sm"
                        ></motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {profileSubView === 'Pusat Bantuan' && (
                <div className="space-y-4 pb-36">
                  <div className="bg-white p-6 rounded-3xl border border-[#3D2B1F]/5 shadow-sm text-center">
                    <div className="h-20 w-20 rounded-full bg-[#3D2B1F]/5 flex items-center justify-center text-[#3D2B1F] mx-auto mb-4">
                      <HelpCircle size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-[#3D2B1F] mb-2">Ada Kendala?</h3>
                    <p className="text-sm text-[#3D2B1F]/60 mb-6">Tim dukungan kami siap membantumu 24/7 untuk setiap pesanan.</p>
                    <a 
                      href="https://wa.me/6285648695615" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full h-14 bg-[#3D2B1F] text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
                    >
                      <Phone size={18} /> Hubungi Kami
                    </a>
                  </div>
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#3D2B1F]/40 ml-2 mt-4">Pertanyaan Populer</p>
                    {[
                      { q: 'Cara membatalkan pesanan', a: 'Anda dapat membatalkan pesanan dalam waktu 1 menit setelah pemesanan dilakukan melalui tab Pesanan Saya.' },
                      { q: 'Metode pembayaran tersedia', a: 'Kami menerima pembayaran via QRIS (Gopay, OVO, Dana, dll) dan Tunai saat pemesanan.' },
                      { q: 'Area jangkauan pengiriman', a: 'Saat ini kami melayani pengiriman untuk area kampus dan sekitarnya dalam radius 1km.' }
                    ].map((faq, i) => (
                      <div key={i} className="bg-white rounded-xl border border-[#3D2B1F]/5 overflow-hidden">
                        <div 
                          onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                          className="p-4 flex items-center justify-between cursor-pointer hover:bg-stone-50 transition-colors"
                        >
                          <span className="text-sm font-bold text-[#3D2B1F]">{faq.q}</span>
                          <ChevronDown size={16} className={`text-[#3D2B1F]/30 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} />
                        </div>
                        <AnimatePresence>
                          {expandedFaq === i && (
                            <motion.div 
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="px-4 pb-4"
                            >
                              <p className="text-xs text-[#3D2B1F]/60 leading-relaxed border-t border-[#3D2B1F]/5 pt-3">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Owner Dashboard Button */}
      {userRole === 'owner' && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenOwnerDashboard}
          className="absolute bottom-28 right-6 z-50 h-14 w-14 rounded-full bg-[#D4AF37] text-white shadow-xl flex items-center justify-center border-4 border-[#F5F2EA]"
        >
          <Settings size={24} />
        </motion.button>
      )}

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-24 bg-[#3D2B1F] flex items-center justify-between px-10 rounded-t-[3.5rem] shadow-2xl z-50">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-white' : 'text-white/40'}`}
        >
          <Home size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'search' ? 'text-white' : 'text-white/40'}`}
        >
          <Search size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Search</span>
        </button>
        <button 
          onClick={() => {
            if (hasActiveOrder && onViewStatus) {
              onViewStatus();
            } else {
              setActiveTab('orders');
            }
          }}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'orders' ? 'text-white' : 'text-white/40'}`}
        >
          <div className="relative">
            <ReceiptText size={24} />
            {hasActiveOrder && (
              <div className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-[#3D2B1F]"></div>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest">Orders</span>
        </button>
        <button 
          onClick={handlePromoClick}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'promo' ? 'text-white' : 'text-white/40'}`}
        >
          <Tag size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Promo</span>
        </button>
        <button 
          onClick={handleProfileClick}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-white' : 'text-white/40'}`}
        >
          <User size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </motion.div>
  );
}

function CheckoutScreen({ address, mapsUrl, cart, onBack, onOrderPlaced }: { address: string, mapsUrl?: string, cart: CartItem | null, onBack: () => void, onOrderPlaced: () => void }) {
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'cash'>('qris');

  if (!cart) return null;

  const totalPayment = cart.totalPrice;

  const toppingsPriceMap: {[key: string]: number} = {
    'Telur Rebus Utuh': 3000,
    'Telur Rebus Mi': 3000,
    'Caisim': 1000,
  };

  const basePrice = cart.item.priceNum * cart.quantity;
  const toppingsCost = cart.toppings.reduce((acc: number, t: string) => acc + (toppingsPriceMap[t] || 0), 0) * cart.quantity;
  const spicinessCost = (cart.spiciness * 1000) * cart.quantity;

  return (
    <motion.div 
      key="checkout"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col h-full overflow-y-auto pb-36"
    >
      <StatusBar />
      
      {/* Header */}
      <div className="flex items-center px-6 pt-4 pb-2 sticky top-0 bg-[#F5F2EA]/90 backdrop-blur-sm z-20">
        <button 
          onClick={onBack}
          className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-[#3D2B1F]/5"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="flex-1 text-center text-xl font-serif font-bold pr-10">Pembayaran</h2>
      </div>

      {/* Selection */}
      <div className="px-6 mt-6">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D2B1F]/50 mb-4 border-b border-[#3D2B1F]/10 pb-2">Pilihan Anda</h3>
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 rounded-2xl overflow-hidden shrink-0 shadow-md">
              <img src={cart.item.img} className="w-full h-full object-cover grayscale-[0.2]" alt={cart.item.name} referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1">
              <p className="font-serif font-bold text-[#3D2B1F]">{cart.item.name}</p>
              {!cart.item.categories.includes('Snack') && (
                <div className="text-[11px] text-[#3D2B1F]/50 mt-1 space-y-0.5">
                  {cart.spiciness > 0 && (
                    <p>Level {cart.spiciness} (+Rp {(cart.spiciness * 1000).toLocaleString()})</p>
                  )}
                  {cart.toppings.length > 0 && (
                    <p>{cart.toppings.join(', ')} (+Rp {cart.toppings.reduce((acc: number, t: string) => acc + (toppingsPriceMap[t] || 0), 0).toLocaleString()})</p>
                  )}
                </div>
              )}
              <p className="font-bold text-[#3D2B1F] mt-1">Rp {cart.totalPrice.toLocaleString()}</p>
            </div>
            <div className="bg-[#3D2B1F]/5 rounded-full px-3 py-1.5 flex items-center gap-3">
              <span className="text-sm font-bold">{cart.quantity}x</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery */}
      <div className="px-6 mt-10">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D2B1F]/50 mb-3">Lokasi Pengiriman</h3>
        <div className="bg-[#3D2B1F]/5 p-5 rounded-2xl border border-[#3D2B1F]/10 flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-[#3D2B1F]/10 flex items-center justify-center text-[#3D2B1F]">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-[#3D2B1F]">{address}</p>
            {mapsUrl && (
              <a 
                href={mapsUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] text-[#D4AF37] font-bold flex items-center gap-1 hover:underline mt-1"
              >
                <MapPin size={10} /> Lihat di Google Maps
              </a>
            )}
          </div>
          <ChevronDown size={18} className="text-[#3D2B1F]/30 -rotate-90" />
        </div>
      </div>

      {/* Payment */}
      <div className="px-6 mt-10">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D2B1F]/50 mb-3">Metode Pembayaran</h3>
        <div className="space-y-3">
          <button 
            onClick={() => setPaymentMethod('qris')}
            className={`w-full p-5 rounded-2xl flex items-center gap-4 transition-all ${paymentMethod === 'qris' ? 'bg-[#3D2B1F] text-white shadow-lg' : 'bg-[#3D2B1F]/5 border border-[#3D2B1F]/10 text-[#3D2B1F]'}`}
          >
            <QrCode size={20} />
            <div className="flex-1 text-left">
              <p className="text-sm font-bold">QRIS</p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">Scan untuk membayar</p>
            </div>
            {paymentMethod === 'qris' && <CheckCircle size={20} />}
          </button>
          <button 
            onClick={() => setPaymentMethod('cash')}
            className={`w-full p-5 rounded-2xl flex items-center gap-4 transition-all ${paymentMethod === 'cash' ? 'bg-[#3D2B1F] text-white shadow-lg' : 'bg-[#3D2B1F]/5 border border-[#3D2B1F]/10 text-[#3D2B1F]'}`}
          >
            <Banknote size={20} />
            <div className="flex-1 text-left">
              <p className="text-sm font-bold">Tunai (Cash)</p>
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/50">Siapkan uang pas ya!</p>
            </div>
            {paymentMethod === 'cash' && <CheckCircle size={20} />}
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="mx-6 mt-10 p-6 rounded-3xl bg-[#3D2B1F]/5 space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-[#3D2B1F]/50">Subtotal</span>
          <span className="font-bold text-[#3D2B1F]">Rp {cart.totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="text-[#3D2B1F]/50">Biaya Pengiriman</span>
          <span className="font-bold text-green-600">Gratis</span>
        </div>
        <div className="h-px bg-[#3D2B1F]/10 w-full"></div>
        <div className="flex justify-between items-end pt-2">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3D2B1F]">Total Pembayaran</span>
          <span className="text-3xl font-serif font-bold text-[#3D2B1F] leading-none">Rp {totalPayment.toLocaleString()}</span>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="absolute bottom-0 left-0 right-0 w-full p-6 bg-[#F5F2EA]/90 backdrop-blur-md border-t border-[#3D2B1F]/5">
        <motion.button 
          onClick={onOrderPlaced}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#3D2B1F] text-[#F5F2EA] h-16 rounded-2xl font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 shadow-xl"
        >
          Buat Pesanan
          <ShoppingBag size={20} />
        </motion.button>
        <div className="h-6 w-full flex justify-center items-end mt-4">
          <div className="w-32 h-1.5 bg-[#3D2B1F]/10 rounded-full"></div>
        </div>
      </div>
    </motion.div>
  );
}

function DetailScreen({ item, onBack, onAddToCart }: { item: any, onBack: () => void, onAddToCart: (cartDetails: CartItem) => void }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [spiciness, setSpiciness] = useState(0);

  const toppings = [
    { name: 'Telur Rebus Utuh', price: 3000 },
    { name: 'Telur Rebus Mi', price: 3000 },
    { name: 'Caisim', price: 1000 },
  ];

  const isSnack = item.categories.includes('Snack');

  const toggleTopping = (name: string) => {
    setSelectedToppings(prev => 
      prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name]
    );
  };

  const spicinessCost = spiciness * 1000;
  const toppingsCost = selectedToppings.reduce((acc, t) => {
    const topping = toppings.find(top => top.name === t);
    return acc + (topping?.price || 0);
  }, 0);

  const totalPrice = (item.priceNum + toppingsCost + spicinessCost) * quantity;

  const handleAddToCart = () => {
    onAddToCart({
      item,
      quantity,
      toppings: selectedToppings,
      spiciness,
      totalPrice
    });
  };

  return (
    <motion.div 
      key="detail"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="flex flex-col h-full overflow-y-auto pb-36 bg-white"
    >
      <div className="relative h-[350px] w-full">
        <img 
          src={item.img} 
          className={`w-full h-full object-cover ${item.name === 'Indomie Goreng Pedas' ? 'object-[center_30%]' : 'object-center'}`}
          alt={item.name} 
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-10">
          <button 
            onClick={onBack}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <button className="h-10 w-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white">
            <SlidersHorizontal size={20} className="rotate-90" />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-[#F5F2EA] -mt-10 rounded-t-[3rem] px-8 pt-8 relative z-10">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-2xl font-serif font-bold text-[#3D2B1F] max-w-[200px]">{item.name}</h2>
          <p className="text-xl font-bold text-[#3D2B1F]">{item.price}</p>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <Star size={16} fill="#D4AF37" className="text-[#D4AF37]" />
          <span className="text-sm font-bold text-[#3D2B1F]">{item.rating} (120+ ulasan)</span>
        </div>

        <p className="text-sm text-[#3D2B1F]/70 leading-relaxed mb-6">
          {item.description}
        </p>

        {!isSnack && (
          <>
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#3D2B1F] mb-4">Tambahan Menu</h3>
              <div className="space-y-3">
                {toppings.map((topping, i) => (
                  <div 
                    key={i} 
                    onClick={() => toggleTopping(topping.name)}
                    className="flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`h-6 w-6 rounded-md border-2 flex items-center justify-center transition-colors ${selectedToppings.includes(topping.name) ? 'bg-[#3D2B1F] border-[#3D2B1F]' : 'border-[#3D2B1F]/20'}`}>
                        {selectedToppings.includes(topping.name) && <CheckCircle size={14} className="text-white" />}
                      </div>
                      <span className="font-bold text-[#3D2B1F]">{topping.name}</span>
                    </div>
                    <span className="text-sm text-[#3D2B1F]/50 font-bold">+Rp {topping.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#3D2B1F] mb-4">Level Pedas Sesukamu</h3>
              <div className="flex items-center gap-4">
                {[0, 1, 2, 3, 4, 5].map((level) => (
                  <button 
                    key={level}
                    onClick={() => setSpiciness(level)}
                    className={`h-10 w-10 rounded-full flex items-center justify-center font-bold transition-all ${spiciness === level ? 'bg-red-700 text-white shadow-lg scale-110' : 'bg-white text-[#3D2B1F] border border-[#3D2B1F]/10'}`}
                  >
                    {level}
                  </button>
                ))}
              </div>
              <p className="text-[10px] text-[#3D2B1F]/40 mt-3 font-bold uppercase tracking-widest">
                {spiciness === 0 ? 'Tidak Pedas' : spiciness <= 2 ? 'Pedas Sedang' : 'Sangat Pedas'}
              </p>
            </div>
          </>
        )}

        <div className="mb-6">
          <h3 className="text-lg font-bold text-[#3D2B1F] mb-3">Instruksi Khusus</h3>
          <textarea 
            placeholder="Contoh: Tanpa daun bawang, ekstra pedas..."
            className="w-full h-24 bg-white rounded-3xl p-6 text-sm font-medium border border-[#3D2B1F]/5 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#3D2B1F]/10 resize-none"
          ></textarea>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 w-full p-6 bg-[#F5F2EA]/90 backdrop-blur-md border-t border-[#3D2B1F]/5 flex items-center gap-6 z-50">
        <div className="flex items-center gap-6 bg-white rounded-2xl px-4 py-3 border border-[#3D2B1F]/10 shadow-sm">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-[#3D2B1F]/5 text-[#3D2B1F] hover:bg-[#3D2B1F]/10 transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="text-xl font-bold text-[#3D2B1F] w-6 text-center">{quantity}</span>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-[#3D2B1F] text-white hover:bg-black transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>
        
        <motion.button 
          onClick={handleAddToCart}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 bg-[#3D2B1F] text-[#F5F2EA] h-16 rounded-2xl font-bold text-sm uppercase tracking-[0.1em] flex items-center justify-center shadow-xl"
        >
          Buat Pesanan Rp {totalPrice.toLocaleString()}
        </motion.button>
      </div>
    </motion.div>
  );
}

function StatusScreen({ onBack, onGoHome, activeOrder, onClearOrder, cart, onExtendOrder, customerName, customerPhone, customerEmail }: { onBack: () => void, onGoHome: (tab?: string) => void, activeOrder: any, onClearOrder?: () => void, cart?: any, onExtendOrder: () => void, customerName: string, customerPhone: string, customerEmail: string }) {
  const [timeLeft, setTimeLeft] = useState(0);

  const itemType = useMemo(() => {
    if (!cart?.item) return 'Indomie';
    if (cart.item.categories.includes('Snack')) return 'Snack';
    return 'Indomie';
  }, [cart]);

  const generateReceiptText = () => {
    if (!cart) return '';
    const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    let text = `*NOTA PEMBELIAN INDOMI NITE*\n`;
    text += `--------------------------------\n`;
    text += `ID Pesanan: #${activeOrder?.id || 'N/A'}\n`;
    text += `Tanggal: ${date} ${time}\n`;
    text += `Pelanggan: ${customerName}\n`;
    text += `--------------------------------\n`;
    text += `*Item:*\n`;
    text += `- ${cart.item.name} x${cart.quantity}\n`;
    if (cart.toppings.length > 0) {
      text += `  Topping: ${cart.toppings.join(', ')}\n`;
    }
    text += `  Level Pedas: ${cart.spiciness}\n`;
    text += `--------------------------------\n`;
    text += `*TOTAL: Rp ${cart.totalPrice.toLocaleString()}*\n`;
    text += `--------------------------------\n`;
    text += `Terima kasih sudah memesan di Indomi Nite!`;
    return text;
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(generateReceiptText());
    const url = `https://wa.me/${customerPhone.replace(/\D/g, '')}?text=${text}`;
    window.open(url, '_blank');
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`Nota Pembelian Indomi Nite - #${activeOrder?.id}`);
    const body = encodeURIComponent(generateReceiptText().replace(/\*/g, ''));
    const url = `mailto:${customerEmail}?subject=${subject}&body=${body}`;
    window.open(url, '_blank');
  };

  // Update timer display
  useEffect(() => {
    if (!activeOrder || activeOrder.status === 'selesai') {
      setTimeLeft(0);
      return;
    }

    const updateTimer = () => {
      const elapsed = (Date.now() - activeOrder.startTime) / 1000;
      const duration = activeOrder.isExtended ? 600 : 300;
      const remaining = Math.max(0, duration - elapsed);
      setTimeLeft(remaining);
      
      // Check for extension need (simulated at 0)
      if (remaining === 0 && !activeOrder.isExtended && activeOrder.status !== 'selesai') {
         onExtendOrder();
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [activeOrder, onExtendOrder]);

  const orderStatus = activeOrder?.status || 'diterima';
  const isExtended = activeOrder?.isExtended || false;
  const hasActiveOrder = !!activeOrder;

  const handlePromoClick = () => {
    onGoHome('promo');
  };

  const handleProfileClick = () => {
    onGoHome('profile');
  };

  const handleSearchClick = () => {
    onGoHome('search');
  };

  const handleOrdersClick = () => {
    onGoHome('orders');
  };

  const dots = Array.from({ length: 120 });

  return (
    <motion.div 
      key="status"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="flex flex-col h-full bg-[#F5F2EA] overflow-hidden relative"
    >
      <StatusBar />

      {/* Header */}
      <div className="flex items-center px-6 pt-4 pb-2">
        <button 
          onClick={onBack}
          className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-[#3D2B1F]/5"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="flex-1 text-center text-xl font-serif font-bold pr-10 text-[#3D2B1F]">Status Pesanan</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {!hasActiveOrder ? (
          <div className="flex flex-col items-center justify-center text-center px-8 pt-20 pb-10">
            <div className="w-24 h-24 rounded-full bg-[#3D2B1F]/5 flex items-center justify-center mb-6">
              <ReceiptText size={40} className="text-[#3D2B1F]/40" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-[#3D2B1F] mb-2">Belum Ada Pesanan</h3>
            <p className="text-[#3D2B1F]/60 mb-8 max-w-[250px]">
              Kamu belum membuat pesanan apapun. Yuk, pesan Indomie spesialmu sekarang!
            </p>
            <button 
              onClick={() => onGoHome('home')}
              className="bg-[#3D2B1F] text-[#F5F2EA] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl hover:bg-black transition-colors"
            >
              Pesan Sekarang
            </button>
          </div>
        ) : (
          <div className="pb-40">
            {/* Banner Animation Area */}
            <div className="relative w-full h-64 mb-8 bg-[#3D2B1F]/5 overflow-hidden rounded-b-[3rem] shadow-sm shrink-0">
              {/* Blurred Background to fill the rectangle */}
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="absolute inset-0 w-full h-full object-cover blur-xl opacity-50 scale-125"
                src="/video-elang.mp4" 
              />
              {/* Main Video */}
              <video 
                autoPlay 
                loop 
                muted 
                playsInline
                className="relative z-10 w-full h-full object-cover object-center"
                src="/video-elang.mp4" 
              />
              {/* Gradient overlay to blend it in */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#F5F2EA] via-transparent to-transparent"></div>
            </div>

            <div className="px-8 flex flex-col items-center">
              {/* Circular Countdown Timer */}
              {orderStatus !== 'selesai' && (
                <div className="flex flex-col items-center justify-center mb-10">
                  <div className="relative w-56 h-56 flex items-center justify-center">
                    {/* SVG Circle */}
                    <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                      {/* Track */}
                      <circle
                        cx="112"
                        cy="112"
                        r="100"
                        stroke="#3D2B1F"
                        strokeWidth="8"
                        fill="transparent"
                        className="opacity-10"
                      />
                      {/* Progress */}
                      <circle
                        cx="112"
                        cy="112"
                        r="100"
                        stroke="#3D2B1F"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 100}
                        strokeDashoffset={2 * Math.PI * 100 * (1 - timeLeft / (isExtended ? 600 : 300))}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-linear"
                      />
                      {/* Dot Indicator */}
                      <circle
                        cx={112 + 100 * Math.cos(((timeLeft / (isExtended ? 600 : 300)) * 2 * Math.PI) - (Math.PI / 2))}
                        cy={112 + 100 * Math.sin(((timeLeft / (isExtended ? 600 : 300)) * 2 * Math.PI) - (Math.PI / 2))}
                        r="6"
                        fill="#3D2B1F"
                        className="transition-all duration-1000 ease-linear"
                      />
                    </svg>
                    
                    {/* Time Display */}
                    <div className="flex flex-col items-center z-10">
                      <span className="text-3xl font-mono font-bold text-[#3D2B1F] tracking-wider">
                        {`00:${Math.floor(timeLeft / 60).toString().padStart(2, '0')}:${Math.floor(timeLeft % 60).toString().padStart(2, '0')}`}
                      </span>
                      <span className="text-xs font-medium text-[#3D2B1F]/60 mt-2">
                        {isExtended ? 'Tambahan 5 menit' : 'Estimasi 5 menit'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Status Text (Moved below timer) */}
              <div className="w-full mb-8 text-center">
                 <h3 className="text-xl font-serif font-bold text-[#3D2B1F] mb-1">
                  {orderStatus === 'diterima' && 'Pesanan Diterima'}
                  {orderStatus === 'dimasak' && 'Sedang Dimasak'}
                  {orderStatus === 'diantar' && 'Sedang Diantar'}
                  {orderStatus === 'selesai' && 'Pesanan Selesai'}
                 </h3>
                 <p className="text-sm text-[#3D2B1F]/60">
                  {orderStatus === 'diterima' && 'Menunggu koki menyiapkan pesananmu.'}
                  {orderStatus === 'dimasak' && 'Harap tunggu sebentar, ya.'}
                  {orderStatus === 'diantar' && 'Kurir sedang menuju ke tempatmu.'}
                  {orderStatus === 'selesai' && `Selamat menikmati ${itemType} spesialmu!`}
                 </p>
              </div>

            {/* Quote Box */}
            <div className="w-full bg-[#3D2B1F]/5 p-6 rounded-3xl flex items-center gap-4 border border-[#3D2B1F]/5 mb-6">
              <div className="text-[#D4AF37]">
                <Utensils size={24} />
              </div>
              <p className="text-sm font-serif italic text-[#3D2B1F]">
                "{itemType} spesialmu akan segera siap!"
              </p>
            </div>

            {/* Owner Simulation Button removed */}

            {orderStatus === 'selesai' && (
              <div className="w-full flex flex-col gap-4 mb-8">
                <div className="bg-white p-6 rounded-3xl border border-[#3D2B1F]/10 shadow-sm">
                  <h4 className="text-sm font-bold text-[#3D2B1F] mb-4 text-center uppercase tracking-widest">Kirim Nota Pembelian</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={handleShareWhatsApp}
                      className="flex items-center justify-center gap-2 bg-[#25D366] text-white py-3 rounded-2xl font-bold text-xs shadow-md hover:opacity-90 transition-opacity"
                    >
                      <Phone size={16} /> WhatsApp
                    </button>
                    <button 
                      onClick={handleShareEmail}
                      className="flex items-center justify-center gap-2 bg-[#3D2B1F] text-white py-3 rounded-2xl font-bold text-xs shadow-md hover:bg-black transition-colors"
                    >
                      <Mail size={16} /> Email
                    </button>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if (onClearOrder) onClearOrder();
                    onGoHome('home');
                  }}
                  className="bg-[#3D2B1F] text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest shadow-lg hover:bg-black transition-colors"
                >
                  Pesan Lagi
                </button>
              </div>
            )}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-24 bg-[#3D2B1F] flex items-center justify-between px-10 rounded-t-[3.5rem] shadow-2xl z-50">
        <button 
          onClick={() => onGoHome('home')}
          className="flex flex-col items-center gap-1 transition-colors text-white/40"
        >
          <Home size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={handleSearchClick}
          className="flex flex-col items-center gap-1 transition-colors text-white/40"
        >
          <Search size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Search</span>
        </button>
        <button 
          onClick={handleOrdersClick}
          className="flex flex-col items-center gap-1 transition-colors text-white"
        >
          <div className="relative">
            <ReceiptText size={24} />
            {hasActiveOrder && (
              <div className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-[#3D2B1F]"></div>
            )}
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest">Orders</span>
        </button>
        <button 
          onClick={handlePromoClick}
          className="flex flex-col items-center gap-1 transition-colors text-white/40"
        >
          <Tag size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Promo</span>
        </button>
        <button 
          onClick={handleProfileClick}
          className="flex flex-col items-center gap-1 transition-colors text-white/40"
        >
          <User size={24} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </motion.div>
  );
}

