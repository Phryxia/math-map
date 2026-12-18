# Banach–Saks 성질

# 개요

**Banach–Saks 성질(Banach–Saks property)** 은 [Banach 공간](banach-spaces.md)의 유계인 열마다 산술평균이 노름으로 수렴하는 부분열이 있다는 성질이다. 평면을 무한차원으로 늘린 공간에서 서로 수직인 단위벡터 $e_1,e_2,\dots$ 는 어느 둘의 거리도 $\sqrt 2$ 여서 수렴하는 부분열이 없지만, 처음 $n$ 개의 평균은 길이가 $1/\sqrt n$ 이어서 $0$ 으로 간다.

무한차원 공간에서 유계인 열은 약하게만 수렴하는 부분열을 갖는다. Banach–Saks 성질은 그 약수렴을 평균을 취해 노름 수렴으로 바꿀 수 있는 공간을 가른다.

# 직관

[Hilbert 공간](hilbert-spaces.md) $\ell^2$ 에서 $e_n$ 의 평균 $s_n=(e_1+\dots+e_n)/n$ 은 성분이 $1/n$ 인 좌표가 $n$ 개이므로 $\Vert s_n\Vert=\sqrt{n\cdot n^{-2}}=1/\sqrt n$ 이다. 항들이 서로 수직이어서 길이의 제곱이 더해지기만 하고, $n$ 개를 더한 길이가 $n$ 이 아니라 $\sqrt n$ 으로 자란다.

$\ell^1$ 에서 같은 평균을 보면 $\Vert s_n\Vert_1=n\cdot(1/n)=1$ 이다. 길이가 줄지 않고, $s_n$ 과 $s_{2n}$ 의 거리도 $1$ 이어서 평균이 수렴하지 않는다. 어느 부분열을 골라도 같은 계산이 나오므로 $\ell^1$ 은 Banach–Saks 성질을 갖지 않는다.

$\ell^2$ 의 계산에서 쓴 것은 서로 다른 항의 내적이 작다는 것뿐이다. 약하게 $0$ 으로 가는 열에서는 뒤의 항이 앞의 항들과 거의 수직이 되도록 부분열을 고를 수 있고, 그러면 같은 계산이 된다.

# 정의

$X$ 가 Banach 공간이라 하자. 모든 유계인 열 $(x_n)$ 이 부분열 $(x_{n_k})$ 와 $x\in X$ 를 가져 다음 극한이 성립하면, $X$ 가 **Banach–Saks 성질** 을 갖는다고 한다.

$$
\lim_{N\to\infty}\Bigl\Vert\frac1N\sum x_{n_k}-x\Bigr\Vert=0
$$

합은 $k=1,\dots,N$ 에 걸친다.

모든 약하게 $0$ 으로 가는 열에 대해서만 이것을 요구하면 **약한 Banach–Saks 성질(weak Banach–Saks property)** 이라 한다. 직관 절의 $\ell^2$ 는 $(e_n)$ 자신이 그 부분열이고 $x=0$ 이다.

# 성질

## Hilbert 공간과 Lᵖ 공간

Banach 와 Saks 의 정리에 따르면, $1\lt p\lt\infty$ 인 $L^p$ 공간과 Hilbert 공간은 Banach–Saks 성질을 갖는다[^1].

Hilbert 공간의 경우 증명은 극한을 빼서 약하게 $0$ 으로 가고 $\Vert x_n\Vert\le M$ 인 열을 다루는 데서 시작한다. 유계인 열은 약하게 수렴하는 부분열을 가지므로 이렇게 줄여도 된다. $y_1=x_1$ 로 두고, $y_1,\dots,y_{k-1}$ 이 정해지면 그 각각과 이루는 내적의 절댓값이 $1/k$ 이하인 항을 $y_k$ 로 고른다. 약하게 $0$ 으로 가므로 이런 항이 있다. 그러면 다음 부등식이 성립한다.

$$
\Bigl\Vert\sum y_k\Bigr\Vert^2\le NM^2+2\sum(k-1)\cdot\frac1k\le N(M^2+2)
$$

왼쪽 합은 $k=1,\dots,N$ 에, 가운데 합은 $k=2,\dots,N$ 에 걸친다. 그래서 평균의 노름은 $\sqrt{(M^2+2)/N}$ 이하다.

## 균일 볼록 공간

Kakutani 의 정리에 따르면, [균일 볼록 공간](uniformly-convex-spaces.md)은 Banach–Saks 성질을 갖는다[^2].

내적 대신 볼록성 계수로 두 벡터의 중점이 짧아지는 양을 재고, 항을 둘씩, 넷씩 묶어 평균의 노름이 줄어드는 것을 보인다.

## 반사성과 관계

Nishiura 와 Waterman 의 정리에 따르면, Banach–Saks 성질을 갖는 공간은 반사적이다[^3].

그래서 이런 공간은 모두 [반사 공간](reflexive-spaces.md)이다. 역은 성립하지 않는다. Baernstein 은 반사적이지만 Banach–Saks 성질을 갖지 않는 공간을 만들었다[^4].

## L¹ 의 약한 Banach–Saks 성질

Szlenk 의 정리에 따르면, $L^1\lbrack 0,1\rbrack$ 은 약한 Banach–Saks 성질을 갖는다[^5].

$L^1$ 은 반사적이지 않으므로 Banach–Saks 성질은 없다. $\ell^\infty$ 의 원소 $(1,1,1,\dots)$ 이 정하는 $\ell^1$ 위의 범함수에서 $e_n$ 의 값이 모두 $1$ 이므로, 직관 절의 $\ell^1$ 의 $(e_n)$ 은 약하게 $0$ 으로 가지 않는 열이다.

# 활용

- 변분법의 존재 증명. 범함수를 최소로 하는 열이 약하게만 수렴할 때, 평균이 노름으로 수렴하는 부분열을 골라 볼록 범함수의 하반연속성을 노름 수렴으로 확인한다. [약한 위상](weak-topology.md)의 Mazur 보조정리(Mazur's lemma)가 볼록결합으로 주는 것을 산술평균으로 준다.
- 확률변수의 평균. 확률변수 열의 산술평균이 수렴하는 부분열을 고르는 Komlós 정리는 $L^1$ 에서 거의 어디서나 수렴하는 판본이다.
- Banach 공간의 분류. Banach–Saks 성질, 약한 Banach–Saks 성질, 반사성, 균일 볼록성 사이의 함의를 비교해 공간의 기하를 가른다.

[^1]: S. Banach, S. Saks, "Sur la convergence forte dans le champ Lᵖ", Studia Mathematica 2 (1930), 51–57.

[^2]: S. Kakutani, "Weak convergence in uniformly convex spaces", Tôhoku Mathematical Journal 45 (1939), 188–193.

[^3]: T. Nishiura, D. Waterman, "Reflexivity and summability", Studia Mathematica 23 (1963), 53–57.

[^4]: A. Baernstein, "On reflexivity and summability", Studia Mathematica 42 (1972), 91–94.

[^5]: W. Szlenk, "Sur les suites faiblement convergentes dans l'espace L", Studia Mathematica 25 (1965), 337–341.

# 연관 문서

## 선수지식

- [균일 볼록 공간](uniformly-convex-spaces.md)
- [약한 위상](weak-topology.md)

## 더 알아보기

아직 연결한 문서가 없다.

#functional_analysis #analysis
