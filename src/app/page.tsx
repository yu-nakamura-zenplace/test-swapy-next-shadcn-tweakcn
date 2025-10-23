"use client"

import { createSwapy } from 'swapy'
import { useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Activity, BarChart3, Users, TrendingUp, ShoppingCart, DollarSign } from 'lucide-react'

export default function Page() {
  const swapy = useRef<ReturnType<typeof createSwapy> | null>(null)
  const container = useRef(null)

  useEffect(() => {
    // If container element is loaded
    if (container.current) {
      swapy.current = createSwapy(container.current)

      // Your event listeners
      swapy.current.onSwap((event) => {
        console.log('swap', event);
      })
    }

    return () => {
      // Destroy the swapy instance on component destroy
      swapy.current?.destroy()
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">ダッシュボード</h1>
          <p className="text-muted-foreground">カードをドラッグして並び替えることができます</p>
        </div>

        <div ref={container} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div data-swapy-slot="sales">
            <div data-swapy-item="sales" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">総売上</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">¥1,234,567</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+20.1%</span> 前月比
                  </p>
                  <Badge className="mt-2" variant="secondary">今月</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div data-swapy-slot="users">
            <div data-swapy-item="users" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">アクティブユーザー</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">2,350</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+180.1%</span> 前月比
                  </p>
                  <Badge className="mt-2" variant="secondary">今月</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div data-swapy-slot="orders">
            <div data-swapy-item="orders" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">注文数</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+573</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+19%</span> 前月比
                  </p>
                  <Badge className="mt-2" variant="secondary">今月</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div data-swapy-slot="revenue">
            <div data-swapy-item="revenue" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">収益率</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+12.5%</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+4.3%</span> 前月比
                  </p>
                  <Badge className="mt-2" variant="secondary">今月</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div data-swapy-slot="activity">
            <div data-swapy-item="activity" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">アクティビティ</CardTitle>
                  <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">+89</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+201</span> 今週
                  </p>
                  <Badge className="mt-2" variant="secondary">今週</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          <div data-swapy-slot="analytics">
            <div data-swapy-item="analytics" className="cursor-move">
              <Card className="hover:shadow-lg transition-shadow duration-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">分析データ</CardTitle>
                  <BarChart3 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">15,234</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600 font-medium">+12%</span> 前月比
                  </p>
                  <Badge className="mt-2" variant="secondary">今月</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}