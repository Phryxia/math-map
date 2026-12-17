# Bishop–Phelps 정리

# 개요

**Bishop–Phelps 정리(Bishop–Phelps theorem)** 는 [Banach 공간](banach-spaces.md)에서 노름을 실제로 어느 단위벡터에서 이루는 선형범함수가 모든 연속 선형범함수 사이에 조밀하다는 정리다. 수열 $x=(x_1,x_2,\dots)$ 가 $0$ 으로 가는 공간에서 $2^{-n}x_n$ 들의 합 $f(x)$ 는 $\vert x_n\vert\le 1$ 일 때 값이 $1$ 에 얼마든지 가까워지지만 $1$ 에 이르지 않는다.

최댓값이 없는 범함수는 최적화 문제의 해가 없다는 뜻이다. Bishop–Phelps 정리는 그런 범함수를 조금만 바꾸면 최댓값을 이루게 된다는 것을 보인다.

# 직관

$c_0$ 를 $0$ 으로 수렴하는 실수열의 공간이라 하고 노름을 $\Vert x\Vert_\infty=\sup_n\vert x_n\vert$ 로 둔다. 절댓값의 합이 유한한 수열 $a=(a_n)$ 은 $a_nx_n$ 들의 합 $f_a(x)$ 로 $c_0$ 위의 연속 선형범함수를 정하고, $\Vert f_a\Vert$ 는 $\vert a_n\vert$ 들의 합이다.

$a_n=2^{-n}$ 이면 $x=(1,\dots,1,0,0,\dots)$ 처럼 앞의 $N$ 개만 $1$ 인 벡터에서 값이 $1-2^{-N}$ 이고, 이것은 $1$ 로 간다. 값이 정확히 $1$ 이려면 모든 $n$ 에서 $x_n=1$ 이어야 하는데, 그런 수열은 $0$ 으로 가지 않으므로 $c_0$ 에 없다. 그래서 $f_a$ 는 단위구에서 최댓값을 갖지 않는다.

$a$ 의 앞 $N$ 개만 남긴 $a^{(N)}$ 은 앞 $N$ 개 좌표에 $\mathrm{sign}(a_n)$ 을 넣은 벡터에서 최댓값 $\Vert a^{(N)}\Vert_1$ 을 이루고, $\Vert a-a^{(N)}\Vert_1=2^{-N}$ 이다. 최댓값을 이루는 범함수가 최댓값이 없는 범함수에 얼마든지 가깝다. Bishop–Phelps 정리는 이것이 모든 Banach 공간에서 성립한다는 것이다.

# 정의

$X$ 는 실 Banach 공간이고 $X^\ast$ 는 [쌍대 공간](dual-space.md)이다. $f\in X^\ast$ 가 어떤 $x$, $\Vert x\Vert=1$ 에서 $f(x)=\Vert f\Vert$ 이면 $f$ 가 **노름을 이룬다(attains its norm)** 고 한다.

$C\subseteq X$ 가 닫힌 볼록집합일 때, $0$ 이 아닌 $f\in X^\ast$ 와 $x_0\in C$ 가 $f(x_0)=\sup_Cf$ 를 만족하면 $f$ 를 $x_0$ 을 지지하는 **지지 범함수(support functional)**, $x_0$ 을 **지지점(support point)** 이라 한다. $C$ 가 단위구이면 지지 범함수는 노름을 이루는 범함수다.

# 성질

## Bishop–Phelps 정리

정리(Bishop–Phelps)[^1]. $C$ 가 Banach 공간 $X$ 의 공집합이 아닌 닫힌 유계 볼록집합이면, $C$ 위에서 최댓값을 이루는 $f\in X^\ast$ 들은 $X^\ast$ 에서 노름에 대해 조밀하다. 특히 노름을 이루는 범함수들은 $X^\ast$ 에서 조밀하다.

Bishop 과 Phelps 는 닫힌 볼록집합의 지지점들이 경계에서 조밀하다는 것도 증명했다[^4].

## 증명 방법

$\Vert f\Vert=1$ 과 $0\lt\varepsilon\lt 1$ 을 잡고, 꼭짓점이 원점인 원뿔 $K=\lbrace x:\varepsilon\Vert x\Vert\le f(x)\rbrace$ 를 둔다. $f$ 가 $C$ 에서 위로 유계이므로 [Ekeland 변분 원리](ekeland-variational-principle.md)를 $-f$ 에 쓰면 $(x_0+K)\cap C=\lbrace x_0\rbrace$ 인 $x_0\in C$ 가 있다.

$x_0+K$ 의 내부와 $C$ 는 겹치지 않는 볼록집합이므로, [Hahn–Banach 정리](hahn-banach-theorem.md)로 두 집합을 가르는 $g\in X^\ast$ 를 잡는다. $g$ 는 $C$ 위에서 $x_0$ 에서 최댓값을 이룬다. $g$ 가 원뿔 $K$ 위에서 아래로 유계라는 조건에서 $\Vert g/\Vert g\Vert-f\Vert\le 2\varepsilon$ 이 나온다.

## James 정리와 맺는 관계

James 정리(James's theorem)는 $X$ 가 반사적일 필요충분조건이 모든 $f\in X^\ast$ 가 노름을 이루는 것이라는 정리다[^2]. [반사 공간](reflexive-spaces.md)이 아닌 공간에는 노름을 이루지 않는 범함수가 반드시 있고, Bishop–Phelps 정리는 그런 공간에서도 노름을 이루는 범함수가 조밀하다는 것을 보인다. 직관 절의 $c_0$ 는 반사적이지 않은 공간의 예다.

## 작용소로 넓히기

노름을 이루는 유계 작용소가 모든 유계 작용소 사이에서 조밀한지는 공간에 따라 다르다. Lindenstrauss 는 노름을 이루는 작용소가 조밀하지 않은 Banach 공간의 쌍이 있음을 보였다[^3].

# 활용

- 부분미분의 조밀성. 하반연속 볼록함수의 [부분미분](subdifferential.md)이 공집합이 아닌 점이 정의역에서 조밀하다는 Brøndsted–Rockafellar 정리는 같은 원뿔 논법으로 증명된다. [볼록 켤레](convex-conjugate.md)의 계산에서 부분미분이 있는 점을 고를 때 쓴다.
- 볼록집합의 기하. 닫힌 유계 볼록집합은 지지점들의 닫힌 볼록껍질이다. 지지점이 경계에서 조밀하다는 것이 이것을 준다.
- 최적화의 근사해. 선형 목적함수가 볼록 제약 위에서 최댓값을 갖지 않아도, 목적함수를 노름으로 $\varepsilon$ 만큼 바꾼 문제는 해를 갖는다.

[^1]: E. Bishop, R. R. Phelps, "A proof that every Banach space is subreflexive", Bulletin of the American Mathematical Society 67 (1961), 97–98.
[^2]: R. C. James, "Weakly compact sets", Transactions of the American Mathematical Society 113 (1964), 129–140.
[^3]: J. Lindenstrauss, "On operators which attain their norm", Israel Journal of Mathematics 1 (1963), 139–148.
[^4]: E. Bishop, R. R. Phelps, "The support functionals of a convex set", Proceedings of Symposia in Pure Mathematics 7, Convexity, American Mathematical Society (1963), 27–35.

# 연관 문서

## 선수지식

- [Hahn–Banach 정리](hahn-banach-theorem.md)
- [Ekeland 변분 원리](ekeland-variational-principle.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #optimization #analysis
