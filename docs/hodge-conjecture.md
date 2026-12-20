# Hodge 추측

# 개요

**Hodge 추측(Hodge conjecture)** 은 복소 사영 다양체의 코호몰로지류 가운데 부분다양체의 류가 반드시 만족하는 조건을 만족하는 것은 실제로 부분다양체들을 유리수 계수로 더한 것의 류라는 추측이다. 두 타원곡선의 곱처럼 복소 $2$ 차원인 다양체에서는 어떤 류가 곡선의 류인지를 [Lefschetz (1,1) 정리](lefschetz-1-1-theorem.md)가 선형대수 조건 하나로 판정한다. 복소 $4$ 차원 다양체 안에 주어진 류의 곡면이 있는지를 같은 꼴의 조건으로 판정할 수 있는지는 일반적으로 판정되지 않았다[^1].

추측이 참이면 부분다양체가 있는지의 물음이 코호몰로지 안에서 유리수 벡터와 부분공간의 교집합을 찾는 선형대수 문제가 된다.

# 직관

Lefschetz (1,1) 정리의 직관 절은 복소 원환면 안의 곡선 $C$ 위에서 정칙 좌표가 하나뿐이라 $dz_1\wedge dz_2$ 의 적분이 $0$ 이 된다는 데서 시작했다. 같은 셈을 높은 차원에서 한다.

$X$ 를 복소 $n$ 차원 다양체, $Z$ 를 그 안의 복소 $n-k$ 차원 부분다양체라 하자. $Z$ 위에는 정칙 좌표가 $n-k$ 개뿐이다. $dz$ 꼴 $p$ 개와 $d\bar z$ 꼴 $q$ 개를 곱한 $(p,q)$ 형식을 $Z$ 위에서 적분할 때 $p+q=2(n-k)$ 이고 $p\gt n-k$ 이면, $dz$ 꼴이 $Z$ 의 정칙 좌표 수보다 많아 형식이 $Z$ 위에서 $0$ 이다. $q\gt n-k$ 일 때도 같으므로 $p=q=n-k$ 인 형식만 $Z$ 위의 적분이 $0$ 이 아닐 수 있다.

[Poincaré 쌍대성](poincare-duality.md)으로 $Z$ 는 정수 코호몰로지류 $\lbrack Z\rbrack\in H^{2k}(X,\mathbb Z)$ 를 준다. 위의 적분 조건을 이 류로 옮기면, 복소계수 코호몰로지의 다음 분해에서 $\lbrack Z\rbrack$ 가 $H^{k,k}$ 성분에만 놓인다.

$$
H^{2k}(X,\mathbb C)=\bigoplus H^{p,q}
$$

직합은 $p+q=2k$ 인 쌍 전체에 걸친다. 부분다양체의 류는 정수류이면서 $H^{k,k}$ 에 놓인다. Hodge 추측은 이 두 조건을 만족하는 류가, 유리수 계수를 허용하면, 모두 부분다양체에서 온다고 말한다. $k=1$ 이면 원환면의 곡선에 대해 Lefschetz (1,1) 정리가 보인 것과 같은 진술이다.

# 정의

$X$ 를 복소수체 위의 매끄러운 사영 [대수다양체](algebraic-varieties.md)라 하고 복소 차원을 $n$ 이라 하자. 사영 다양체는 [Kähler 다양체](kahler-manifolds.md)이므로 직관 절의 분해가 [Hodge 이론](hodge-theory.md)으로 성립한다.

**대수적 순환(algebraic cycle)** 은 여차원 $k$ 인 기약 부분다양체 $Z_i$ 들에 정수 계수 $n_i$ 를 매겨 형식적으로 더한 것이다. 순환류 사상(cycle class map)은 다음 식으로 순환에 류를 대응시킨다.

$$
\mathrm{cl}\Big(\sum n_iZ_i\Big)=\sum n_i\lbrack Z_i\rbrack\in H^{2k}(X,\mathbb Z)
$$

두 합은 순환의 성분 전체에 걸친다. **Hodge 류(Hodge class)** 는 유리 코호몰로지류 가운데 복소계수로 보았을 때 $H^{k,k}$ 에 놓이는 것이다. 그 전체는 다음 군이다.

$$
\mathrm{Hdg}^k(X)=H^{2k}(X,\mathbb Q)\cap H^{k,k}
$$

직관 절의 셈은 대수적 순환의 류가 Hodge 류라는 것이다. 두 타원곡선의 곱 $E_1\times E_2$ 에서 $E_1\times\lbrace q\rbrace$ 와 $\lbrace p\rbrace\times E_2$ 의 류가 $\mathrm{Hdg}^1$ 의 원소다.

Hodge 추측은 모든 $k$ 에서 $\mathrm{Hdg}^k(X)$ 의 원소가 대수적 순환의 류의 유리수 계수 결합이라고 말한다. 곧 $\mathrm{cl}\otimes\mathbb Q$ 가 $\mathrm{Hdg}^k(X)$ 위로 가는 전사다.

# 성질

## 여차원 1

$k=1$ 이면 추측이 정수 계수로 성립한다. 사영 다양체에서 Lefschetz (1,1) 정리는 $H^{1,1}$ 에 놓이는 정수류가 정칙 선다발의 첫째 Chern 류이고, 정칙 선다발은 인자에서 오므로 그 류가 초곡면의 정수 결합의 류라는 것을 준다.

## 곡선의 류

$k=n-1$ 이면 추측이 성립한다. 초평면 단면의 류를 $h\in H^2(X,\mathbb Q)$ 라 하면, 강한 Lefschetz 정리(hard Lefschetz theorem)에 따라 $h^{n-2}$ 를 곱하는 사상이 다음 동형이다.

$$
H^2(X,\mathbb Q)\to H^{2n-2}(X,\mathbb Q)
$$

이 사상은 $H^{1,1}$ 을 $H^{n-1,n-1}$ 로 보내므로 $\mathrm{Hdg}^1$ 에서 $\mathrm{Hdg}^{n-1}$ 로 가는 동형이다. 인자 $D$ 는 $D$ 와 일반적인 초평면 $n-2$ 개의 교집합인 곡선으로 간다. 그래서 $\mathrm{Hdg}^{n-1}$ 의 원소는 곡선의 류의 유리수 결합이고, 복소 $3$ 차원 이하의 사영 다양체에서는 모든 $k$ 에서 추측이 성립한다[^2].

## 정수 계수 판본의 실패

$\mathrm{Hdg}^k$ 를 정수 계수로 바꾼 진술은 거짓이다. 꼬임 원소인 정수류는 복소계수로 보내면 $0$ 이므로 언제나 $H^{k,k}$ 조건을 만족한다. Atiyah 와 Hirzebruch 는 대수적 순환의 류가 아닌 꼬임 정수류를 가진 사영 다양체를 만들었다[^3]. 그래서 추측은 유리수 계수로 진술한다.

## Kähler 다양체로 넓히기

$X$ 를 사영이 아닌 콤팩트 Kähler 다양체로 바꾸면 대수적 순환 대신 연접 해석적 층(coherent analytic sheaf)의 Chern 류를 쓴다. Voisin 은 이 판본이 거짓인 $4$ 차원 복소 원환면을 만들었다[^4]. 이 예의 Hodge 류는 어떤 연접 층의 Chern 류의 유리수 결합도 아니다.

## Hodge 궤적의 대수성

매끄러운 사영 다양체의 족 $X_t$ 에서 연속적으로 따라가는 류 $\alpha_t$ 가 Hodge 류인 매개변수 $t$ 의 집합을 Hodge 궤적(Hodge locus)이라 한다. 추측이 참이면 $\alpha_t$ 는 그 위에서 대수적 순환의 류이므로 Hodge 궤적은 대수적 부분다양체의 셀 수 있는 합집합이다. Cattani, Deligne, Kaplan 은 이 결론을 추측 없이 증명했다[^5].

# 활용

- [Noether–Lefschetz 정리](noether-lefschetz-theorem.md). $\mathbb P^3$ 안의 곡면의 족에서 Picard 수가 커지는 매개변수의 집합은 $k=1$ 인 Hodge 궤적이고, 그 정리는 이 집합이 셀 수 있는 개의 진부분다양체의 합집합이라는 것을 보인다.
- [아벨 다양체](abelian-varieties.md). Weil 은 Hodge 류가 인자의 류의 곱으로 생성되지 않는 복소 $4$ 차원 아벨 다양체를 만들었다[^6]. 이 꼴의 아벨 다양체가 여차원 $2$ 의 추측을 시험하는 사례로 쓰인다.

[^1]: P. Deligne, *The Hodge Conjecture*, Clay Mathematics Institute 공식 문제 설명. https://www.claymath.org/wp-content/uploads/2022/06/hodge.pdf

[^2]: J. D. Lewis, *A Survey of the Hodge Conjecture*, 2nd ed., CRM Monograph Series 10, American Mathematical Society, 1999.

[^3]: M. F. Atiyah and F. Hirzebruch, "Analytic cycles on complex manifolds", *Topology* 1 (1962), 25–45.

[^4]: C. Voisin, "A counterexample to the Hodge conjecture extended to Kähler varieties", *International Mathematics Research Notices* 2002, no. 20, 1057–1075.

[^5]: E. Cattani, P. Deligne and A. Kaplan, "On the locus of Hodge classes", *Journal of the American Mathematical Society* 8 (1995), 483–506.

[^6]: A. Weil, "Abelian varieties and the Hodge ring", 1977, *Œuvres Scientifiques* III, Springer, 1979, 421–429.

# 연관 문서

## 선수지식

- [Lefschetz (1,1) 정리](lefschetz-1-1-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#complex_analysis #algebra #differential_geometry
