# 네 꼭짓점 정리

# 개요

**네 꼭짓점 정리(four-vertex theorem)** 는 자기 자신과 만나지 않는 매끄러운 닫힌 평면 곡선의 곡률이 적어도 두 번 극대가 되고 두 번 극소가 된다는 정리다. 가로로 긴 타원을 한 바퀴 돌면 긴 축의 두 끝에서 가장 많이 휘고 짧은 축의 두 끝에서 가장 덜 휜다. 그러면 한 곳에서만 가장 많이 휘고 한 곳에서만 가장 덜 휘는 닫힌 곡선도 그릴 수 있는가. 네 꼭짓점 정리는 곡선이 자기 자신과 만나지 않으면 그런 곡선이 없다고 답한다.

# 직관

타원 $(2\cos t,\sin t)$ 를 따라간다. [곡률](curvature.md)의 일반 매개변수 공식에 넣으면 다음 식이 나온다.

$$
\kappa(t)=\frac{2}{(4\sin^2t+\cos^2t)^{3/2}}
$$

분모는 $t=0,\pi$ 에서 가장 작고 $t=\pi/2,3\pi/2$ 에서 가장 크다. 그래서 긴 축의 끝 $(\pm 2,0)$ 에서 곡률이 $2$ 로 가장 크고, 짧은 축의 끝 $(0,\pm 1)$ 에서 $1/4$ 로 가장 작다. 한 바퀴 도는 동안 곡률은 커졌다 작아지기를 두 번 한다.

# 정의

평면 곡선 $\gamma(s)=(x(s),y(s))$ 가 [호길이로 매개화](arc-length.md)되어 있으면 단위접벡터는 $T=(x',y')$ 이다. $T$ 를 반시계 방향으로 직각만큼 돌린 벡터를 $N=(-y',x')$ 로 두면 $T'$ 는 $N$ 의 배수이고, 다음 식으로 정한 $\kappa$ 를 **부호 곡률(signed curvature)** 이라 한다.

$$
T'=\kappa N
$$

곡선이 왼쪽으로 돌면 $\kappa\gt 0$, 오른쪽으로 돌면 $\kappa\lt 0$ 이고 $\vert\kappa\vert$ 는 곡률이다. 직관 절의 타원은 반시계 방향으로 돌므로 부호 곡률이 곡률과 같다.

곡률이 미분 가능할 때 $\kappa'(s)=0$ 인 점을 곡선의 **꼭짓점(vertex)** 이라 한다. 타원 $(2\cos t,\sin t)$ 의 꼭짓점은 두 축의 끝 네 점이고, 원은 곡률이 일정하므로 모든 점이 꼭짓점이다.

자기 자신과 만나지 않는 닫힌 곡선을 **단순 닫힌 곡선(simple closed curve)** 이라 한다. [Jordan 곡선 정리](jordan-curve-theorem.md)에 따라 단순 닫힌 곡선은 평면을 안과 밖 두 영역으로 나눈다.

네 꼭짓점 정리에 따르면, 곡률이 연속 미분 가능한 단순 닫힌 평면 곡선은 꼭짓점을 적어도 네 개 갖는다[^1][^2]. 곡률이 상수가 아니면 $\kappa$ 는 극대를 적어도 두 번, 극소를 적어도 두 번 갖는다.

# 성질

## 볼록 곡선의 증명

닫힌 곡선에서 $T=(x',y')$ 와 $T'=\kappa N$ 으로 $x''=-\kappa y'$, $y''=\kappa x'$ 이다. 부분적분하면 다음 세 적분이 모두 $0$ 이다.

$$
\begin{gathered}
\oint\kappa'\thinspace ds=0\cr
\oint x\kappa'\thinspace ds=-\oint y''\thinspace ds=0\cr
\oint y\kappa'\thinspace ds=\oint x''\thinspace ds=0
\end{gathered}
$$

그래서 어느 직선 $ax+by=c$ 에 대해서도 $\oint(ax+by-c)\kappa'\thinspace ds=0$ 이다.

곡률이 극대인 점 $P$ 와 극소인 점 $Q$ 가 하나씩뿐이라고 하자. $P$ 에서 $Q$ 로 가는 한쪽 호에서 $\kappa'\le 0$ 이고 다른 쪽 호에서 $\kappa'\ge 0$ 이다. 곡선이 볼록하면 $P$ 와 $Q$ 를 지나는 직선은 곡선과 이 두 점에서만 만나므로, $ax+by-c$ 는 각 호에서 부호가 일정하고 두 호에서 부호가 다르다. 부호를 맞추면 $(ax+by-c)\kappa'$ 가 곡선 전체에서 $0$ 이상이고 어디선가 양수여서 적분이 양수다. 이것은 적분이 $0$ 이라는 데 어긋난다.

따라서 극대와 극소가 하나씩일 수는 없다. 극대와 극소는 곡선을 따라 번갈아 나오므로 개수가 같고, 꼭짓점은 넷 이상이다. 이 증명은 1909 년 Mukhopadhyaya 가 볼록 곡선에 대해 한 것이다[^1]. 볼록이 아닌 단순 닫힌 곡선은 1912 년 Kneser 가 증명했다[^2].

## 곡률 반지름의 Fourier 계수

볼록 곡선을 접선이 $x$ 축과 이루는 각 $\theta$ 로 매개화하고 곡률 반지름을 $\rho(\theta)=1/\kappa$ 로 둔다. $ds=\rho\thinspace d\theta$ 이고 곡선이 닫혀 있으므로 다음 식이 성립한다.

$$
\int_0^{2\pi}\rho(\theta)\cos\theta\thinspace d\theta=\int_0^{2\pi}\rho(\theta)\sin\theta\thinspace d\theta=0
$$

그래서 $\rho'$ 의 [Fourier 급수](fourier-series.md)는 상수항과 $\cos\theta$, $\sin\theta$ 항이 없다. Fourier 급수가 $n$ 차 항부터 시작하는 연속함수는 한 주기에 부호를 적어도 $2n$ 번 바꾼다는 Sturm–Hurwitz 정리(Sturm–Hurwitz theorem)로 $\rho'$ 는 부호를 적어도 네 번 바꾸고, 꼭짓점이 넷 이상이다.

## 단순성이 필요한 예

안쪽 고리가 있는 달팽이꼴(limaçon) $r=1+2\cos\theta$ 는 자기 자신과 만나는 닫힌 곡선이다. [극좌표](polar-coordinates.md) 곡선의 곡률 공식에 넣고 $c=\cos\theta$ 로 두면 다음 식이 나온다.

$$
\kappa=\frac{9+6c}{(5+4c)^{3/2}}
$$

이 식을 $c$ 로 미분하면 $-12(2+c)(5+4c)^{-5/2}$ 이고, $-1\le c\le 1$ 에서 음수다. 그래서 $\kappa$ 는 $\sin\theta=0$ 인 $\theta=0$ 과 $\theta=\pi$ 에서만 극값을 갖고, 꼭짓점이 둘뿐이다. 단순하지 않은 닫힌 곡선에서는 정리가 성립하지 않는다.

## 역

$S^1$ 위의 연속함수 $\kappa$ 가 상수이거나 극대와 극소를 적어도 두 번씩 가지면, 곡률이 $\kappa$ 인 단순 닫힌 평면 곡선이 있다. 곧 네 꼭짓점 정리의 조건이 곡률 함수에 대한 유일한 제약이다. $\kappa\gt 0$ 인 경우는 1971 년 Gluck 이 증명했고[^3], 부호가 바뀌는 경우까지는 2005 년 Dahlberg 가 증명했다[^4].

# 활용

- 공간 곡선. 볼록체의 경계 위에 있는 닫힌 공간 곡선은 [곡률](curvature.md) 문서의 비틀림 $\tau$ 가 $0$ 인 점을 적어도 네 개 갖는다. 이것을 Sedykh 정리(Sedykh's theorem)라 하고, 볼록 평면 곡선의 네 꼭짓점 정리가 이 정리의 특수한 경우로 나온다[^5].

[^1]: S. Mukhopadhyaya, "New methods in the geometry of a plane arc", *Bulletin of the Calcutta Mathematical Society* 1, 1909, pp. 31–37.

[^2]: A. Kneser, "Bemerkungen über die Anzahl der Extreme der Krümmung auf geschlossenen Kurven und über verwandte Fragen in einer nicht euklidischen Geometrie", *Festschrift Heinrich Weber*, 1912, pp. 170–180.

[^3]: H. Gluck, "The converse to the four vertex theorem", *L'Enseignement Mathématique* 17, 1971, pp. 295–309.

[^4]: B. Dahlberg, "The converse of the four vertex theorem", *Proceedings of the American Mathematical Society* 133, 2005, pp. 2131–2135.

[^5]: V. D. Sedykh, "Four vertices of a convex space curve", *Bulletin of the London Mathematical Society* 26, 1994, pp. 177–180.

# 연관 문서

## 선수지식

- [곡률](curvature.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #topology #analysis
