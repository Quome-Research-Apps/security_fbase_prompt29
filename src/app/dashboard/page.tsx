import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { newsletters, subscribers, writers } from '@/lib/data';
import { DollarSign, Newspaper, Users } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

// Assuming we are logged in as the first writer
const currentWriter = writers[0];
const writerNewsletters = newsletters.filter(n => n.writerId === currentWriter.id);
const writerSubscribers = subscribers.filter(s => s.writerId === currentWriter.id);
const monthlyRevenue = writerSubscribers.length * currentWriter.subscriptionPrice;

export default function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-headline font-bold text-foreground">
          Welcome back, {currentWriter.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's a snapshot of your newsletter's performance.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Subscribers
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{writerSubscribers.length}</div>
            <p className="text-xs text-muted-foreground">
              Your loyal readers
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Est. Monthly Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(monthlyRevenue)}
            </div>
            <p className="text-xs text-muted-foreground">
              Based on {writerSubscribers.length} subscribers
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Published Issues
            </CardTitle>
            <Newspaper className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{writerNewsletters.length}</div>
            <p className="text-xs text-muted-foreground">
              Total articles published
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Publications</CardTitle>
          <CardDescription>
            Manage and view your recently published newsletters.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead className="hidden md:table-cell">
                  Published Date
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {writerNewsletters.slice(0, 5).map((newsletter) => (
                <TableRow key={newsletter.id}>
                  <TableCell className="font-medium">
                    {newsletter.title}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    <Badge variant="default">Published</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(new Date(newsletter.publishedAt), 'MMMM d, yyyy')}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button asChild variant="ghost" size="sm">
                       <Link href={`/archive/${newsletter.writerId}/${newsletter.id}`}>
                        View
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
