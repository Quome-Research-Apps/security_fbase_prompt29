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
import { subscribers, writers } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';

// Assuming we are logged in as the first writer
const currentWriter = writers[0];
const writerSubscribers = subscribers.filter(s => s.writerId === currentWriter.id);

export default function SubscribersPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-headline font-bold text-foreground">
          Your Subscribers
        </h1>
        <p className="text-muted-foreground mt-1">
          A list of your followers who have subscribed to your content.
        </p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Subscriber List</CardTitle>
          <CardDescription>
            You have {writerSubscribers.length} total subscribers.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Email</TableHead>
                <TableHead>Subscription Date</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {writerSubscribers.map((subscriber) => (
                <TableRow key={subscriber.id}>
                  <TableCell className="font-medium">
                    {subscriber.email}
                  </TableCell>
                  <TableCell>
                    {formatDistanceToNow(new Date(subscriber.subscribedAt), { addSuffix: true })}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant="outline">Active</Badge>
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
