import { useEffect, useState } from 'react';
import { MapPin, Search, Loader2, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface Store {
  retailer: string;
  store_name: string;
  suburb: string;
  postcode: string;
  product: string;
  price: string;
  availability: string;
  url: string;
  status: string;
  last_updated: string;
}

interface StockData {
  product: string;
  region: string;
  total_stores: number;
  stores: Store[];
  generated_at: string;
  note: string;
}

/**
 * Healthcare-Minimalist Design: Home Page
 * - Clean, trust-focused layout with medical blue and sage green
 * - Asymmetric grid: left sidebar for filters, right for store results
 * - Emphasis on clarity and information hierarchy
 * - Calm, reassuring aesthetic for parent decision-making
 */
export default function Home() {
  const [stockData, setStockData] = useState<StockData | null>(null);
  const [filteredStores, setFilteredStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRetailer, setSelectedRetailer] = useState<string>('');
  const [selectedSuburb, setSelectedSuburb] = useState<string>('');

  // Load stock data
  useEffect(() => {
    const loadStockData = async () => {
      try {
        setLoading(true);
        const response = await fetch('/stock_data.json');
        if (!response.ok) throw new Error('Failed to load stock data');
        const data: StockData = await response.json();
        setStockData(data);
        setFilteredStores(data.stores);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load stock data');
      } finally {
        setLoading(false);
      }
    };

    loadStockData();
  }, []);

  // Filter stores based on search and selections
  useEffect(() => {
    if (!stockData) return;

    let filtered = stockData.stores;

    // Search by store name or suburb
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        store =>
          store.store_name.toLowerCase().includes(term) ||
          store.suburb.toLowerCase().includes(term) ||
          store.postcode.includes(term)
      );
    }

    // Filter by retailer
    if (selectedRetailer) {
      filtered = filtered.filter(store => store.retailer === selectedRetailer);
    }

    // Filter by suburb
    if (selectedSuburb) {
      filtered = filtered.filter(store => store.suburb === selectedSuburb);
    }

    setFilteredStores(filtered);
  }, [searchTerm, selectedRetailer, selectedSuburb, stockData]);

  // Get unique values for filters
  const retailers = stockData ? Array.from(new Set(stockData.stores.map(s => s.retailer))).sort() : [];
  const suburbs = stockData ? Array.from(new Set(stockData.stores.map(s => s.suburb))).sort() : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-foreground text-lg">Loading store information...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-6 border-destructive/20 bg-destructive/5">
          <div className="flex gap-3 items-start">
            <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-foreground mb-1">Error Loading Data</h2>
              <p className="text-sm text-foreground/70">{error}</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Aptamil Stock Finder</h1>
              <p className="text-sm text-muted-foreground">Find availability across Auckland</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Product Info Card */}
              <Card className="p-4 bg-accent/5 border-accent/20">
                <h3 className="font-bold text-foreground mb-2 text-sm">Product</h3>
                <p className="text-sm text-foreground/70">{stockData?.product}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {stockData?.total_stores} stores with stock
                </p>
              </Card>

              {/* Search Filter */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Store name, suburb..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Retailer Filter */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Retailer</label>
                <div className="space-y-2">
                  <Button
                    variant={selectedRetailer === '' ? 'default' : 'outline'}
                    onClick={() => setSelectedRetailer('')}
                    className="w-full justify-start text-sm"
                  >
                    All Retailers
                  </Button>
                  {retailers.map(retailer => (
                    <Button
                      key={retailer}
                      variant={selectedRetailer === retailer ? 'default' : 'outline'}
                      onClick={() => setSelectedRetailer(retailer)}
                      className="w-full justify-start text-sm"
                    >
                      {retailer}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Suburb Filter */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-foreground">Suburb</label>
                <select
                  value={selectedSuburb}
                  onChange={e => setSelectedSuburb(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-md text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">All Suburbs</option>
                  {suburbs.map(suburb => (
                    <option key={suburb} value={suburb}>
                      {suburb}
                    </option>
                  ))}
                </select>
              </div>

              {/* Info Box */}
              <div className="p-3 bg-muted/30 rounded-lg text-xs text-foreground/70 space-y-1">
                <p className="font-semibold text-foreground/80">💡 Tip</p>
                <p>Use filters to find stores near you. Click on a store for more details.</p>
              </div>
            </div>
          </aside>

          {/* Right Content - Store Results */}
          <section className="lg:col-span-3">
            {filteredStores.length === 0 ? (
              <Card className="p-12 text-center border-dashed">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-bold text-foreground mb-2">No stores found</h3>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search filters to find stores with stock.
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {/* Results Header */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-foreground">
                    {filteredStores.length} Store{filteredStores.length !== 1 ? 's' : ''} Found
                  </h2>
                  <span className="text-xs text-muted-foreground">
                    Showing results for {stockData?.region}
                  </span>
                </div>

                {/* Store Cards */}
                <div className="grid gap-4">
                  {filteredStores.map((store, index) => (
                    <Card
                      key={`${store.store_name}-${index}`}
                      className="p-5 hover:shadow-md transition-all duration-200 border-l-4 border-l-primary"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-foreground text-base mb-1">
                            {store.store_name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4" />
                            <span>{store.suburb}, {store.postcode}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full">
                            {store.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border/50">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Retailer</p>
                          <p className="text-sm font-semibold text-foreground">{store.retailer}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Price</p>
                          <p className="text-sm font-semibold text-foreground">{store.price}</p>
                        </div>
                        <div className="col-span-2">
                          <p className="text-xs text-muted-foreground mb-1">Availability</p>
                          <p className="text-sm text-foreground">{store.availability}</p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-border/50">
                        <a
                          href={store.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:text-primary/80 font-semibold inline-flex items-center gap-1 transition-colors"
                        >
                          Visit Store Website →
                        </a>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Note */}
            <div className="mt-8 p-4 bg-muted/30 rounded-lg text-xs text-foreground/70 border border-border/50">
              <p className="font-semibold text-foreground/80 mb-1">📋 Important Note</p>
              <p>{stockData?.note}</p>
              <p className="mt-2">Last updated: {stockData?.generated_at ? new Date(stockData.generated_at).toLocaleString() : 'Unknown'}</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
