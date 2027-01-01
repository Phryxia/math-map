# 파라모듈러 형식

# 개요

**파라모듈러 형식(paramodular form)** 은 차수 $2$ 의 [Siegel 모듈러 형식](siegel-modular-forms.md)에서 변환군 $\mathrm{Sp_4}(\mathbb Z)$ 를 수준 $N$ 의 파라모듈러 군 $K(N)$ 으로 바꾼 것이다[^1]. 도체가 $N$ 인 유리수체 위의 [타원곡선](elliptic-curves.md)은 수준 $N$, 가중치 $2$ 의 [모듈러 형식](modular-forms.md)과 짝을 이룬다. 도체가 $N$ 인 [아벨 다양체](abelian-varieties.md) 가운데 곡면의 짝이 될 형식을 찾으려면 차수 $2$ 에서 수준 $N$ 에 맞는 군이 필요하다. Brumer 와 Kramer 는 그 군으로 $K(N)$ 을 골라, 도체 $N$ 의 아벨 곡면이 $K(N)$ 에 대한 가중치 $2$ 의 파라모듈러 형식과 짝을 이룬다고 추측했다[^2].

# 직관

Siegel 상반공간 $\mathbb H\_2$ 의 점을 다음처럼 적는다.

$$
Z=\begin{pmatrix}\tau&z\cr z&\omega\end{pmatrix}
$$

[Jacobi 형식](jacobi-forms.md) 문서는 차수 $2$ 의 Siegel 형식을 $e^{2\pi im\omega}$ 의 거듭제곱으로 전개해, 계수마다 지수 $m$ 의 Jacobi 형식을 얻었다. 수준 $N$ 의 파라모듈러 형식 $F$ 도 같은 전개를 갖는데, 나오는 지수가 $N$ 의 배수뿐이다[^4].

$$
F(Z)=\sum\_{m\ge 0}\phi\_{mN}(\tau,z)\thinspace e^{2\pi imN\omega},\qquad \phi\_{mN}\in J\_{k,mN}
$$

그래서 지수 $N$ 의 Jacobi 형식 $\phi\_N$ 하나를 주면 전개의 첫 계수가 정해진다. 거꾸로 $\phi\_N$ 에서 나머지 계수를 모두 만들어 파라모듈러 형식을 짓는 방법이 성질 절의 Gritsenko 승강이고, Jacobi 형식 문서의 Saito–Kurokawa 승강의 변형이다[^2].

가중치 $2$, 소수 수준 $p$ 에서는 $p\lt 600$ 의 거의 모든 경우에 첨점형식이 모두 이런 승강으로 나온다[^1]. 승강으로 나오지 않는 첨점형식이 처음 나타나는 소수 수준은 $277$ 이고, 도체가 소수인 아벨 곡면의 가장 작은 도체도 $277$ 이다[^1][^2].

# 정의

## 파라모듈러 군

$\gamma=\mathrm{diag}(1,1,N,1)$ 로 두고, 정수 성분의 $4\times 4$ 행렬 전체를 $M\_4(\mathbb Z)$ 라 한다. 수준 $N$ 의 **파라모듈러 군(paramodular group)** 은 다음 군이다[^2].

$$
K(N)=\gamma M\_4(\mathbb Z)\gamma^{-1}\cap\mathrm{Sp_4}(\mathbb Q)
$$

$\gamma M\_4(\mathbb Z)\gamma^{-1}$ 의 원소는 $\gamma X\gamma^{-1}$ 꼴이고, $(i,j)$ 성분은 $X$ 의 $(i,j)$ 성분에 $\gamma$ 의 $i$ 번째 대각 성분을 곱하고 $j$ 번째 대각 성분으로 나눈 것이다. 그래서 셋째 열에는 분모 $N$ 이 허용되고 셋째 행에는 $N$ 의 배수가 강제된다. $N=1$ 이면 $\gamma$ 가 단위행렬이므로 $K(1)=\mathrm{Sp_4}(\mathbb Z)$ 다. 문헌마다 좌표의 순서가 달라 이 행렬의 꼴이 다르게 적힌다. 이 문서의 Fourier–Jacobi 전개와 승강은 $Z$ 의 $\omega$ 가 수준 $N$ 과 묶이는 규약을 따른다[^4].

## 파라모듈러 형식

$\mathrm{Sp_4}(\mathbb Q)$ 의 원소 $g$ 를 $2\times 2$ 블록으로 적고, $\mathbb H\_2$ 위의 함수 $F$ 와 가중치 $k$ 에 대해 다음처럼 둔다.

$$
g=\begin{pmatrix}A&B\cr C&D\end{pmatrix},\qquad (F\vert\_k g)(Z)=\det(CZ+D)^{-k}F\big((AZ+B)(CZ+D)^{-1}\big)
$$

$\mathbb H\_2$ 위의 정칙함수 $F$ 가 모든 $g\in K(N)$ 에 대해 $F\vert\_kg=F$ 를 만족하면 $F$ 를 수준 $N$, 가중치 $k$ 의 **파라모듈러 형식** 이라 한다[^1]. 그 공간을 $M\_k(K(N))$, 첨점형식(cusp form)의 공간을 $S\_k(K(N))$ 이라 쓴다. $N=1$ 이면 Siegel 모듈러 형식 문서의 차수 $2$ 형식과 같다. 직관 절의 전개를 $F$ 의 Fourier–Jacobi 전개(Fourier–Jacobi expansion)라 한다.

# 성질

## Gritsenko 승강

Gritsenko 는 Saito–Kurokawa 승강의 변형으로, 지수 $N$ 의 Jacobi 형식에서 $K(N)$ 에 대한 가중치 $k$ 의 파라모듈러 형식으로 가는 Hecke 작용과 맞물리는 사상을 도입했다[^2]. 이것을 **Gritsenko 승강(Gritsenko lift)** 이라 한다.

$\phi\in J\_{k,N}$ 와 양의 정수 $m$ 에 대해 지수를 $m$ 배로 올리는 연산자를 다음처럼 둔다[^4].

$$
(\phi\vert\_kT\_-(m))(\tau,z)=m^{-1}\sum\_{ad=m}\sum\_{b\bmod d}a^k\phi\Big(\frac{a\tau+b}{d},az\Big)\in J\_{k,mN}
$$

$\phi$ 가 첨점형식이면 다음 급수가 $K(N)$ 에 대한 가중치 $k$ 의 파라모듈러 첨점형식이다[^4].

$$
\mathrm{Grit}(\phi)(Z)=\sum\_{m\ge 1}(\phi\vert\_kT\_-(m))(\tau,z)\thinspace e^{2\pi imN\omega}
$$

$\phi$ 의 Fourier 계수를 $c(n,r)$ 로 적으면 $\mathrm{Grit}(\phi)$ 의 계수는 다음과 같다[^1].

$$
a\begin{pmatrix}n&r/2\cr r/2&mN\end{pmatrix}=\sum\_{\delta\mid(n,r,m)}\delta^{k-1}c\Big(\frac{mn}{\delta^2},\frac r\delta\Big)
$$

전개의 $m=1$ 계수는 $\phi\vert\_kT\_-(1)=\phi$ 이므로, 승강의 첫 Fourier–Jacobi 계수는 $\phi$ 자신이다. 승강으로 나온 고유형식은 Ramanujan 한계를 어기고 그 $L$ 급수는 극을 갖는다[^2]. 소수 수준 $p$ 에서 해석적 정규화를 쓰면 승강 $F$ 의 스피너 $L$ 함수는 가중치 $2k-2$, 수준 $p$ 의 타원 모듈러 형식 $f$ 로 다음처럼 갈라진다[^5].

$$
L(F,s)=\zeta(s+\tfrac12)\thinspace\zeta(s-\tfrac12)\thinspace L(f,s)
$$

## 가중치 2 의 소수 수준

Poor 와 Yuen 은 가중치 $2$, 소수 수준의 첨점형식을 계산했다[^1].

- $p\le 23$ 이면 $S\_2(K(p))=\lbrace 0\rbrace$ 이다.
- $p\lt 600$ 이고 $p$ 가 $277,349,353,389,461,523,587$ 이 아니면 $S\_2(K(p))$ 는 Gritsenko 승강으로 생성된다.
- $S\_2(K(277))$ 의 차원은 $11$ 이고, 그 가운데 승강이 펼치는 부분공간의 차원은 $10$ 이다.

제곱 인수가 없는 수준 $N\lt 300$ 으로 넓히면 $S\_2(K(N))$ 은 $N=249$ 와 $N=295$ 를 빼고 지수 $N$ 의 Jacobi 첨점형식의 승강 공간이고, 두 예외에는 승강이 아닌 신형식이 하나씩 더 있다[^8].

# 활용

- 파라모듈러 추측(paramodular conjecture). Brumer 와 Kramer 의 추측은 $\mathrm{End}\_{\mathbb Q}A=\mathbb Z$ 인 도체 $N$ 의 아벨 곡면 $A$ 의 동종류와, 유리 고윳값을 갖고 Gritsenko 승강이 아닌 가중치 $2$ 의 $K(N)$ 파라모듈러 형식을 상수배를 빼고 일대일로 짝짓는다. 짝을 이루는 둘은 $L$ 급수가 같다[^2]. Poor 와 Yuen 은 이것을 Shimura–Taniyama 추측을 차수 $2$ 로 일부 넓힌 것이라 부른다[^1]. 뒤에 Calegari 가 지적한 현상 때문에 추측을 고친 판이 나왔다[^3].
- 잠재적 모듈러성. Boxer, Calegari, Gee, Pilloni 는 $\mathrm{End}\_{\mathbb C}A=\mathbb Z$ 인 유리수체 위의 모듈러 아벨 곡면이 꼬임을 빼고 무한히 많음을 증명했다. 그 전에 알려진 구체적인 예는 도체 $277$, $353$, $587$, $731$ 의 곡면이었다[^6].
- 아벨 곡면의 모듈라이. Gritsenko 와 Nikulin 은 승강으로 임의 편극을 가진 아벨 곡면의 모듈라이를 정하는 파라모듈러 군 전체에 대한 형식을 만들었다. $N=1$ 에서 $\eta(\tau)^9\vartheta(\tau,z)$ 를 승강한 것이 가중치 $5$ 의 Siegel 첨점형식 $\Delta\_5$ 다[^7].

[^1]: C. Poor, D. S. Yuen, "Paramodular cusp forms", *Mathematics of Computation* 84 (2015), 1401–1438, DOI 10.1090/S0025-5718-2014-02870-6, arXiv:0912.0049.
[^2]: A. Brumer, K. Kramer, "Paramodular abelian varieties of odd conductor", *Transactions of the American Mathematical Society* 366 (2014), 2463–2516, DOI 10.1090/S0002-9947-2013-05909-0, arXiv:1004.4699, 추측 1.1.
[^3]: A. Brumer, K. Kramer, "Corrigendum to Paramodular abelian varieties of odd conductor", *Transactions of the American Mathematical Society* 372 (2019), 2251–2254, DOI 10.1090/tran/7792.
[^4]: V. Gritsenko, H. Wang, "Theta block conjecture for paramodular forms of weight 2", arXiv:1812.08698, 정리 2.2.
[^5]: N. Ryan, G. Tornaría, "A Böcherer-type conjecture for paramodular forms", arXiv:1006.1582.
[^6]: G. Boxer, F. Calegari, T. Gee, V. Pilloni, "Abelian surfaces over totally real fields are potentially modular", *Publications Mathématiques de l'IHÉS* 134 (2021), 153–501, DOI 10.1007/s10240-021-00128-2, arXiv:1812.09269, 정리 1.1.5.
[^7]: V. Gritsenko, V. Nikulin, "Automorphic forms and Lorentzian Kac–Moody algebras. Part II", arXiv:alg-geom/9611028.
[^8]: C. Poor, J. Shurman, D. Yuen, "Siegel paramodular forms of weight 2 and squarefree level", arXiv:1612.00925.

# 연관 문서

## 선수지식

- [Jacobi 형식](jacobi-forms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#number_theory #complex_analysis #algebra
